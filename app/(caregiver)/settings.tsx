import AccountSvg from "@/components/Svg/accountSvg";
import ChangeSvg from "@/components/Svg/changeSvg";
import HelpSvg from "@/components/Svg/helpSvg";
import LogoutSvg from "@/components/Svg/LogoutSvg";
import MoonSvg from "@/components/Svg/MoonSvg";
import ReportSvg from "@/components/Svg/ReportSvg";
import SyncSvg from "@/components/Svg/syncSvg";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";

const settings = () => {
  const [loaded, error] = useFonts({
    "Archivo-Black": require("../../Fonts/ArchivoBlack-Regular.ttf"),
    Montserrat: require("../../Fonts/Montserrat.ttf"),
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.back}>
        <Ionicons
          name="chevron-back"
          size={scale(32)}
          color="#077E1C"
          style={{ marginRight: scale(6) }}
        />
        <Text style={styles.title}>Settings</Text>
      </View>

      {/*Features Card Settings*/}
      <View style={styles.card}>
        <Text style={styles.type}>Features</Text>

        {/*Auto Sync Selection*/}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <SyncSvg />
            <Text>Auto Sync</Text>
          </View>
          <Switch />
        </View>
        {/*DarkMode Selection*/}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <MoonSvg />
            <Text>Dark Mode</Text>
          </View>
          <Switch />
        </View>
      </View>

      {/*General Card Settings*/}
      <View style={styles.card}>
        <Text style={styles.type}>General</Text>

        {/*Account Selection*/}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <AccountSvg />
            <Text>Account Settings</Text>
          </View>
        </View>

        {/*TechSupport Selection*/}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <HelpSvg />
            <Text>Help and Support</Text>
          </View>
        </View>

        {/*Report Selection*/}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <ReportSvg />
            <Text>Report</Text>
          </View>
        </View>

        {/*Change Selection*/}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <ChangeSvg />
            <Text>Change Account</Text>
          </View>
        </View>

        {/*Logout Selection*/}
        <View style={styles.selection}>
          <View style={styles.selectionContent}>
            <LogoutSvg />
            <Text style={{ color: "red" }}>Logout</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(15),
  },
  title: {
    fontWeight: "bold",
    fontSize: scale(30),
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
  },
  selectionContent: {
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  icons: { width: scale(24), height: verticalScale(24) },
  type: {
    fontWeight: "bold",
    fontFamily: "Montserrat",
    fontSize: 16,
    marginBottom: verticalScale(15),
  },
});
export default settings;
