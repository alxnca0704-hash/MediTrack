import AccountSvg from "@/components/Svg/accountSvg";
import ChangeSvg from "@/components/Svg/changeSvg";
import HelpSvg from "@/components/Svg/helpSvg";
import LogoutSvg from "@/components/Svg/LogoutSvg";
import MoonSvg from "@/components/Svg/MoonSvg";
import ReportSvg from "@/components/Svg/ReportSvg";
import SyncSvg from "@/components/Svg/syncSvg";
import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";

const Settings = () => {
  const { signOut } = useAuth();
  const router = useRouter();

  const [autoSync, setAutoSync] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: async () => {
          await signOut();
          router.replace("/(auth)");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Back + Title */}
      <View style={styles.back}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="chevron-back"
            size={scale(32)}
            color="#077E1C"
            style={{ marginRight: scale(6) }}
          />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      {/* Features Card */}
      <View style={styles.card}>
        <Text style={styles.type}>Features</Text>

        {/* Auto Sync */}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <SyncSvg />
            <Text style={styles.label}>Auto Sync</Text>
          </View>
          <Switch
            value={autoSync}
            onValueChange={setAutoSync}
            trackColor={{ false: "#D1D5DB", true: "#077E1C" }}
            thumbColor={Platform.OS === "android" ? "#fff" : undefined}
          />
        </View>

        {/* Dark Mode */}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <MoonSvg />
            <Text style={styles.label}>Dark Mode</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#D1D5DB", true: "#077E1C" }}
            thumbColor={Platform.OS === "android" ? "#fff" : undefined}
          />
        </View>
      </View>

      {/* General Card */}
      <View style={styles.card}>
        <Text style={styles.type}>General</Text>

        {/* Account Settings */}
        <TouchableOpacity style={styles.selection}>
          <View style={styles.selectionContent}>
            <AccountSvg />
            <Text style={styles.label}>Account Settings</Text>
          </View>
          <Ionicons name="chevron-forward" size={scale(16)} color="#9CA3AF" />
        </TouchableOpacity>

        {/* Help and Support */}
        <TouchableOpacity style={styles.selection}>
          <View style={styles.selectionContent}>
            <HelpSvg />
            <Text style={styles.label}>Help and Support</Text>
          </View>
          <Ionicons name="chevron-forward" size={scale(16)} color="#9CA3AF" />
        </TouchableOpacity>

        {/* Report */}
        <TouchableOpacity style={styles.selection}>
          <View style={styles.selectionContent}>
            <ReportSvg />
            <Text style={styles.label}>Report</Text>
          </View>
          <Ionicons name="chevron-forward" size={scale(16)} color="#9CA3AF" />
        </TouchableOpacity>

        {/* Change Account */}
        <TouchableOpacity style={styles.selection}>
          <View style={styles.selectionContent}>
            <ChangeSvg />
            <Text style={styles.label}>Change Account</Text>
          </View>
          <Ionicons name="chevron-forward" size={scale(16)} color="#9CA3AF" />
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity style={styles.selection} onPress={handleLogout}>
          <View style={styles.selectionContent}>
            <LogoutSvg />
            <Text style={[styles.label, { color: "#EF4444" }]}>Logout</Text>
          </View>
          <Ionicons name="chevron-forward" size={scale(16)} color="#EF4444" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(15),
    backgroundColor: "#F9FAFB",
  },
  title: {
    fontWeight: "bold",
    fontSize: scale(30),
    color: "#111827",
  },
  back: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: verticalScale(30),
  },
  card: {
    backgroundColor: "#E7E7E7",
    flexDirection: "column",
    paddingHorizontal: scale(25),
    paddingVertical: verticalScale(20),
    borderRadius: 30,
    marginBottom: verticalScale(20),
  },
  selection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(10),
  },
  selectionContent: {
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    fontSize: scale(13),
    color: "#374151",
    fontWeight: "500",
  },
  type: {
    fontWeight: "bold",
    fontFamily: "Montserrat",
    fontSize: 16,
    marginBottom: verticalScale(15),
    color: "#111827",
  },
});

export default Settings;
