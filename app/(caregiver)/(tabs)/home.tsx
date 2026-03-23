import PatientCard from "@/components/PatientCard";
import BurgerSvg from "@/components/Svg/burgerSvg";
import { mockUsersStatic } from "@/Data/mockUser";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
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

      {/* Patients label */}
      <View style={styles.listLabel}>
        <Text style={styles.patientLabel}>Patients</Text>
        <Text style={styles.seeAllLabel}>See all</Text>
      </View>

      {/* Horizontal FlatList for patient cards */}
      <FlatList
        data={mockUsersStatic.slice(0, 4)}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PatientCard name={item.name} avatar={item.avatar} />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.patientList}
      />

      {/* Discover Module Card */}
      <View style={{ marginTop: verticalScale(40) }}>
        {/* ✅ Outer View clips the card shape with overflow hidden */}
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

          {/* ✅ Character sits inside the card, bottom-right, fully visible */}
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
    paddingBottom: verticalScale(20),
    marginTop: verticalScale(50),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: verticalScale(15),
    paddingRight: scale(20),
    marginBottom: verticalScale(40),
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  userTextContainer: {
    marginLeft: 5,
  },
  userName: {
    fontFamily: "Montsserat",
    fontWeight: "bold",
    fontSize: scale(17),
  },
  userRole: {
    fontFamily: "Montsserat",
    color: "#4e4e4e",
  },
  avatar: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(50) / 2,
  },
  listLabel: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: scale(20),
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  patientLabel: {
    fontWeight: "bold",
    fontSize: scale(20),
  },
  seeAllLabel: {
    fontSize: scale(12),
    color: "#077E1C",
  },
  patientList: {
    paddingRight: scale(20),
    paddingBottom: verticalScale(5),
  },
  moduleCard: {
    backgroundColor: "#077E1C",
    marginRight: scale(20),
    // ✅ Enough paddingBottom so the character image is fully inside the card
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(20),
    paddingHorizontal: scale(10),
    borderRadius: 30,
    overflow: "hidden", // ✅ Clips child elements to the card's rounded corners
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
    backgroundColor: "#000",
    width: scale(100),
    height: verticalScale(30),
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  characterImage: {
    position: "absolute",
    width: scale(300), // ✅ Slightly wider so the head isn't cut off
    height: verticalScale(290),
    right: scale(-30),
    bottom: scale(-130),
    transform: [{ rotate: "16deg" }],
  },
});

export default Home;
