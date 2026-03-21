import { ClerkLoaded, ClerkProvider, useAuth } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { useFonts } from "expo-font";
import { Slot, SplashScreen } from "expo-router";
import { useEffect } from "react";
import { LogBox } from "react-native";

LogBox.ignoreLogs(["Clerk: Clerk has been loaded with development keys"]);

// ✅ Created OUTSIDE the component so it's never recreated on re-render
const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!);

const clerkPubKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
if (!clerkPubKey) {
  throw new Error("EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY is not set!");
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
          <Slot />
        </ConvexProviderWithClerk>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
