import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

type PatientCardProps = {
  name: string;
  avatar: string;
};

const PatientCard = ({ name, avatar }: PatientCardProps) => {
  return (
    <View style={styles.card}>
      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        <Image
          source={{ uri: avatar }}
          style={{ width: "100%", height: "100%" }}
        />
      </View>

      {/* Name + subtitle */}
      <View style={{ marginLeft: scale(12), flex: 1 }}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.viewDetails}>See Details</Text>
      </View>

      {/* Chevron pushed to the right */}
      <TouchableOpacity>
        <Ionicons
          name="chevron-forward"
          size={scale(20)}
          color="#077E1C"
          style={{ marginRight: scale(6) }}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    height: verticalScale(85),
    width: scale(300),
    marginRight: 20,
    marginTop: verticalScale(10),
    borderRadius: 30,
    paddingHorizontal: 10,

    // iOS shadow
    shadowColor: "#8d8d8d",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,

    // Android shadow
    elevation: 7,
  },
  avatarWrapper: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(56) / 2,
    overflow: "hidden",
  },
  name: {
    fontWeight: "bold",
    fontSize: scale(16),
  },
  viewDetails: {
    color: "#A2A2A2",
  },
});

export default PatientCard;
