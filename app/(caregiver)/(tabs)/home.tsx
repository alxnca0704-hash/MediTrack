import BurgerSvg from "@/components/Svg/burgerSvg";
import { mockUsersStatic } from "@/Data/mockUser";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

const Home = () => {
  const { user } = useUser();
  const router = useRouter();

  // show first 3 patients as preview
  const previewPatients = mockUsersStatic.slice(0, 3);

  return (
    <ScrollView
      style={styles.wrapper}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userContainer}>
          <Image source={{ uri: user?.imageUrl }} style={styles.avatar} />
          <View style={styles.userTextContainer}>
            <Text style={styles.userName}>{user?.fullName}</Text>
            <Text style={styles.userRole}>Caregiver</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => router.push("/(caregiver)/settings")}>
          <BurgerSvg width={scale(37)} height={verticalScale(37)} />
        </TouchableOpacity>
      </View>

      {/* Patients Card */}
      <View style={styles.patientsCard}>
        {/* Top row */}
        <View style={styles.patientsCardHeader}>
          <Text style={styles.patientsCardTitle}>Patients</Text>
          <TouchableOpacity
            onPress={() => router.push("/(caregiver)/patientsList")}
          >
            <Text style={styles.seeAllLabel}>See all</Text>
          </TouchableOpacity>
        </View>

        {/* Preview avatars + names */}
        {previewPatients.map((patient) => (
          <View key={patient.id} style={styles.patientRow}>
            <Image
              source={{ uri: patient.avatar }}
              style={styles.patientAvatar}
            />
            <View style={{ marginLeft: scale(10) }}>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.patientSub}>Patient</Text>
            </View>
          </View>
        ))}

        {/* Total count */}
        <View style={styles.totalRow}>
          <Text style={styles.totalText}>
            +{mockUsersStatic.length - 3} more patients
          </Text>
          <TouchableOpacity
            style={styles.viewAllBtn}
            onPress={() => router.push("/(caregiver)/patientsList")}
          >
            <Text style={{ color: "#fff", fontSize: scale(12) }}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* Decorative image */}
        <Image
          source={require("../../../Images/leaves.png")}
          style={styles.decorImage}
          resizeMode="contain"
        />
      </View>

      {/* Discover Module Card */}
      <View style={{ marginTop: verticalScale(20) }}>
        <View style={styles.moduleCard}>
          <View style={styles.moduleTextContainer}>
            <Text style={styles.moduleTitle}>Discover Module</Text>
            <Text style={styles.moduleDescription}>
              Explore helpful medication guides and learn how to manage
              treatments with confidence.
            </Text>
          </View>
          <TouchableOpacity style={styles.moduleBtn}>
            <Text style={{ color: "#fff" }}>See Modules</Text>
          </TouchableOpacity>

          <Image
            source={require("../../../Images/character.png")}
            style={styles.characterImage}
            resizeMode="contain"
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    paddingLeft: scale(20),
    paddingBottom: verticalScale(40),
    marginTop: verticalScale(50),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: verticalScale(15),
    paddingRight: scale(20),
    marginBottom: verticalScale(30),
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  userTextContainer: {
    marginLeft: 5,
  },
  userName: {
    fontFamily: "Montserrat",
    fontWeight: "bold",
    fontSize: scale(17),
  },
  userRole: {
    fontFamily: "Montserrat",
    color: "#4e4e4e",
  },
  avatar: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(50) / 2,
  },

  // Patients Card
  patientsCard: {
    backgroundColor: "#3342ad",
    marginRight: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(20),
    paddingHorizontal: scale(20),
    borderRadius: 30,
    overflow: "hidden",
    marginBottom: verticalScale(10),
  },
  patientsCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(14),
  },
  patientsCardTitle: {
    color: "#fff",
    fontWeight: "700",
    fontSize: scale(20),
  },
  seeAllLabel: {
    fontSize: scale(12),
    color: "#fff",
    opacity: 0.8,
  },
  patientRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  patientAvatar: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(38) / 2,
    borderWidth: 2,
    borderColor: "#fff",
  },
  patientName: {
    color: "#fff",
    fontWeight: "600",
    fontSize: scale(13),
  },
  patientSub: {
    color: "#fff",
    opacity: 0.7,
    fontSize: scale(11),
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: verticalScale(6),
  },
  totalText: {
    color: "#fff",
    opacity: 0.8,
    fontSize: scale(12),
  },
  viewAllBtn: {
    backgroundColor: "#000",
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(14),
    borderRadius: 12,
  },
  decorImage: {
    position: "absolute",
    width: scale(120),
    height: verticalScale(120),
    right: scale(-10),
    top: scale(-10),
    opacity: 0.15,
  },

  // Module Card
  moduleCard: {
    backgroundColor: "#0fc57f",
    marginRight: scale(20),
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(20),
    paddingHorizontal: scale(20),
    borderRadius: 30,
    overflow: "hidden",
  },
  moduleTitle: {
    color: "#fff",
    fontWeight: "700",
    fontSize: scale(20),
  },
  moduleDescription: {
    color: "#fff",
    fontSize: scale(10),
    textAlign: "justify",
  },
  moduleTextContainer: {
    width: scale(160),
    marginBottom: 20,
  },
  moduleBtn: {
    backgroundColor: "#000000",
    width: scale(100),
    height: verticalScale(30),
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  characterImage: {
    position: "absolute",
    width: scale(300),
    height: verticalScale(290),
    right: scale(-50),
    bottom: scale(-150),
    transform: [{ rotate: "16deg" }],
  },
});

export default Home;
