import { useSSO } from "@clerk/clerk-expo";
import React, { createContext, useContext } from "react";

type AuthContextType = {
  signInWith: (
    strategy:
      | "oauth_google"
      | "oauth_facebook"
      | "oauth_apple"
      | "oauth_tiktok",
  ) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { startSSOFlow } = useSSO();

  const signInWith = async (
    strategy:
      | "oauth_google"
      | "oauth_facebook"
      | "oauth_apple"
      | "oauth_tiktok",
  ) => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy });

      if (createdSessionId) {
        await setActive!({ session: createdSessionId });
      }
    } catch (err: any) {
      console.log(`${strategy} OAuth Error message:`, err?.message);
      console.log("Full error:", JSON.stringify(err, null, 2));
    }
  };

  return (
    <AuthContext.Provider value={{ signInWith }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
