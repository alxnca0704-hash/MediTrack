import { useAuth, useUser } from "@clerk/clerk-expo";
import { useConvexAuth, useQuery } from "convex/react";
import { Redirect, Stack } from "expo-router";
import { api } from "../../convex/_generated/api";

export default function AuthLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const { isAuthenticated } = useConvexAuth();

  const convexUser = useQuery(
    api.users.getUser,
    isAuthenticated && user?.id ? { clerkId: user.id } : "skip",
  );

  // Still loading Clerk
  if (!isLoaded) return null;

  // Not signed in — show sign-in screen
  if (!isSignedIn || !isAuthenticated) {
    return <Stack screenOptions={{ headerShown: false }} />;
  }

  // Waiting for Convex user to load
  if (convexUser === undefined) return null;

  // Profile not complete → setup
  if (!convexUser?.profileComplete) {
    return <Redirect href="/(auth)/SetUpProfileScreen" />;
  }

  // ✅ Profile complete — route by role
  if (convexUser.role === "patient") {
    return <Redirect href="/(patient)/home" />;
  }

  if (convexUser.role === "caregiver") {
    return <Redirect href="/(caregiver)/home" />;
  }

  // Fallback — role not set yet, send back to setup
  return <Redirect href="/(auth)/SetUpProfileScreen" />;
}
