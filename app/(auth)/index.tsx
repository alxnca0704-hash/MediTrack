import { useSSO } from "@clerk/clerk-expo";
import * as AuthSession from "expo-auth-session";
import React, { useCallback } from "react";
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

const SignInScreen = () => {
  const { startSSOFlow } = useSSO();

  const handleSSO = useCallback(
    async (strategy: "oauth_google" | "oauth_facebook" | "oauth_apple") => {
      try {
        const redirectUrl = AuthSession.makeRedirectUri({
          scheme: "mediTrack",
          ...(process.env.NODE_ENV === "production" && {
            native: "mediTrack:///(auth)/index",
          }),
        });

        const { createdSessionId, setActive } = await startSSOFlow({
          strategy,
          redirectUrl,
        });

        if (createdSessionId && setActive) {
          await setActive({ session: createdSessionId });
        }
      } catch (error) {
        console.error(`SSO error [${strategy}]:`, error);
      }
    },
    [startSSOFlow],
  );

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      <Image
        source={require("../../Images/Abstract.png")}
        style={styles.abstract}
      />
      <View style={styles.titleAndSubtextContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>MediTrack</Text>
          <Image
            source={require("../../Images/leaves.png")}
            style={styles.titleImage}
          />
        </View>
        <Text style={styles.subtext}>Smarter Medication Healthier Lives.</Text>
      </View>

      <View style={{ alignItems: "center" }}>
        <TouchableOpacity
          style={styles.signInButton}
          onPress={() => handleSSO("oauth_google")}
        >
          <Text style={styles.buttonText}>Sign in with Google</Text>
          <Image
            source={require("../../Images/Google.png")}
            style={styles.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signInButton}
          onPress={() => handleSSO("oauth_facebook")}
        >
          <Text style={styles.buttonText}>Sign in with Facebook</Text>
          <Image
            source={require("../../Images/Facebook.png")}
            style={styles.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signInButton}
          onPress={() => handleSSO("oauth_apple")}
        >
          <Text style={styles.buttonText}>Sign in with Apple</Text>
          <Image
            source={require("../../Images/Apple.png")}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1 },
  abstract: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
    borderRadius: 51,
    marginBottom: verticalScale(24),
  },
  titleAndSubtextContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(20),
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
  },
  titleText: { fontSize: 32, fontFamily: "Archivo-Black" },
  titleImage: {
    width: scale(30),
    height: verticalScale(30),
    transform: [{ rotate: "45deg" }],
  },
  subtext: { color: "#838383", fontSize: 16 },
  signInButton: {
    width: scale(330),
    height: verticalScale(70),
    borderRadius: 20,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    shadowColor: "#535353",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
    backgroundColor: "#fff",
    paddingHorizontal: scale(30),
    marginBottom: verticalScale(10),
  },
  buttonText: {
    fontFamily: "Montserrat",
    fontWeight: "bold",
    color: "#666666",
    fontSize: 16,
  },
  icon: { width: scale(34), height: verticalScale(34) },
});

export default SignInScreen;
