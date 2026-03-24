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

// ✅ module-level variable — survives Fast Refresh
let hasNavigated = false;

function InitialLayout() {
  const { isSignedIn, isLoaded: isAuthLoaded } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const segments = useSegments();

  const dbUser = useQuery(
    api.users.getUser,
    isSignedIn && user ? { clerkId: user.id } : "skip",
  );

  const createOrGetUser = useMutation(api.users.createOrGetUser);

  useEffect(() => {
    if (!isSignedIn || !user) return;
    const primaryEmail = user.primaryEmailAddress?.emailAddress ?? "";
    createOrGetUser({ clerkId: user.id, email: primaryEmail });
  }, [isSignedIn, user]);

  useEffect(() => {
    if (!isAuthLoaded) return;
    if (isSignedIn && dbUser === undefined) return;
    if (hasNavigated) return; // ✅ module-level check

    const inAuthGroup = segments[0] === "(auth)";
    const inCaregiverGroup = segments[0] === "(caregiver)";
    const inPatientGroup = segments[0] === "(patient)";

    if (!isSignedIn) {
      if (!inAuthGroup) router.replace("/(auth)");
      return;
    }

    if (!dbUser?.profileComplete) {
      router.replace("/(auth)/SetUpProfileScreen");
      return;
    }

    if (dbUser.role === "caregiver") {
      if (!inCaregiverGroup) {
        router.replace("/(caregiver)/(tabs)/home");
      }
    } else {
      if (!inPatientGroup) {
        router.replace("/(patient)/home");
      }
    }

    hasNavigated = true; // ✅ module-level set
  }, [isAuthLoaded, isSignedIn, dbUser]);

  // ✅ reset on sign out so next login routes correctly
  useEffect(() => {
    if (!isSignedIn) hasNavigated = false;
  }, [isSignedIn]);

  if (!isAuthLoaded || (isSignedIn && dbUser === undefined)) return null;

  return <Slot />;
}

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
