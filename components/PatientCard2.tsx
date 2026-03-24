import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

type PatientCardProps = {
  name: string;
  avatar: string;
  role?: string;
  onPress?: () => void;
};

const PatientCard2 = ({
  name,
  avatar,
  role = "Patient",
  onPress,
}: PatientCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        <Image
          source={{ uri: avatar }}
          style={{ width: "100%", height: "100%" }}
        />
      </View>

      {/* Name + role */}
      <View style={{ marginLeft: scale(12), flex: 1 }}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
      </View>

      {/* Chevron */}
      <Ionicons
        name="chevron-forward"
        size={scale(20)}
        color="#A2A2A2"
        style={{ marginRight: scale(6) }}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    height: verticalScale(75),
    width: scale(300),
    marginBottom: verticalScale(5),
    borderRadius: 20,
    paddingHorizontal: scale(12),

    // iOS shadow
    shadowColor: "#b0b0b0",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,

    // Android shadow
    elevation: 4,
  },
  avatarWrapper: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(50) / 2,
    overflow: "hidden",
  },
  name: {
    fontWeight: "bold",
    fontSize: scale(15),
    color: "#1a1a1a",
  },
  role: {
    color: "#919191",
    fontSize: scale(12),
    marginTop: verticalScale(2),
  },
});

export default PatientCard2;
