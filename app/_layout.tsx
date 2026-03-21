import {
  ClerkLoaded,
  ClerkProvider,
  useAuth,
  useUser,
} from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { ConvexReactClient, useMutation, useQuery } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { useFonts } from "expo-font";
import { Slot, SplashScreen, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { LogBox } from "react-native";
import { api } from "../convex/_generated/api";

LogBox.ignoreLogs(["Clerk: Clerk has been loaded with development keys"]);

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!);

const clerkPubKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
if (!clerkPubKey) {
  throw new Error("EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY is not set!");
}

// ─── Inner component: has access to Convex + Clerk hooks ─────────────────────
function InitialLayout() {
  const { isSignedIn, isLoaded: isAuthLoaded } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const segments = useSegments();

  // Only runs when signed in; returns undefined while unauthenticated
  const dbUser = useQuery(
    api.users.getUser,
    isSignedIn && user ? { clerkId: user.id } : "skip",
  );

  const createOrGetUser = useMutation(api.users.createOrGetUser);

  // When a user signs in, ensure their record exists in Convex
  useEffect(() => {
    if (!isSignedIn || !user) return;

    const primaryEmail = user.primaryEmailAddress?.emailAddress ?? "";
    createOrGetUser({ clerkId: user.id, email: primaryEmail });
  }, [isSignedIn, user]);

  // Redirect logic — re-runs whenever auth state or dbUser changes.
  // This is the single source of truth for navigation, including after
  // SetUpProfileScreen saves the profile (dbUser.profileComplete flips to true).
  useEffect(() => {
    if (!isAuthLoaded) return;
    // dbUser still loading — wait before redirecting
    if (isSignedIn && dbUser === undefined) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!isSignedIn) {
      // Not signed in → send to auth
      if (!inAuthGroup) router.replace("/(auth)");
      return;
    }

    // Signed in but profile not complete → setup screen
    if (!dbUser?.profileComplete) {
      router.replace("/(auth)/SetUpProfileScreen");
      return;
    }

    // Profile complete → route by role
    if (dbUser.role === "caregiver") {
      router.replace("/(caregiver)/home");
    } else {
      router.replace("/(patient)/home");
    }
  }, [isAuthLoaded, isSignedIn, dbUser, segments]);

  // Block rendering until Clerk is loaded and (if signed in) dbUser is resolved
  // to prevent a brief flash of the wrong screen
  if (!isAuthLoaded || (isSignedIn && dbUser === undefined)) return null;

  return <Slot />;
}

// ─── Root layout ─────────────────────────────────────────────────────────────
export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Archivo-Black": require("../Fonts/ArchivoBlack-Regular.ttf"),
    Montserrat: require("../Fonts/Montserrat.ttf"),
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <ClerkProvider publishableKey={clerkPubKey} tokenCache={tokenCache}>
      <ClerkLoaded>
        <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
          <InitialLayout />
        </ConvexProviderWithClerk>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
