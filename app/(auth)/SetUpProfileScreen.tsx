import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { scale, verticalScale } from "react-native-size-matters";
import { api } from "../../convex/_generated/api";

const GENDER_OPTIONS = ["Male", "Female"];
const ROLE_OPTIONS = ["Patient", "Caregiver"];
const DIALYSIS_OPTIONS = [
  "Hemodialysis (HD)",
  "Peritoneal Dialysis (PD)",
  "Continuous Renal Replacement Therapy (CRRT)",
  "Home Hemodialysis",
];

const SetupProfileScreen = () => {
  const { user } = useUser();
  const setupProfile = useMutation(api.users.setupProfile);

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");
  const [dialysisType, setDialysisType] = useState("");
  const [loading, setLoading] = useState(false);

  const [genderModalVisible, setGenderModalVisible] = useState(false);
  const [roleModalVisible, setRoleModalVisible] = useState(false);
  const [dialysisModalVisible, setDialysisModalVisible] = useState(false);

  const handleContinue = async () => {
    if (!fullName.trim()) return Alert.alert("Please enter your full name");
    if (!age) return Alert.alert("Please enter your age");
    if (!gender) return Alert.alert("Please select your gender");
    if (!role) return Alert.alert("Please select your role");
    if (role === "Patient" && !dialysisType)
      return Alert.alert("Please select your dialysis type");

    try {
      setLoading(true);

      await setupProfile({
        clerkId: user!.id,
        fullName: fullName.trim(),
        age: parseInt(age),
        sex: gender.toLowerCase() as "male" | "female",
        role: role.toLowerCase() as "patient" | "caregiver",
        dialysisType: role === "Patient" ? dialysisType : undefined,
      });

      // Redirect is handled automatically by the root layout
      // watching the dbUser query — no manual navigation needed here
    } catch (err) {
      console.error("Setup error:", err);
      Alert.alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const DropdownModal = ({
    visible,
    options,
    onSelect,
    onClose,
  }: {
    visible: boolean;
    options: string[];
    onSelect: (val: string) => void;
    onClose: () => void;
  }) => (
    <Modal transparent visible={visible} animationType="fade">
      <TouchableOpacity
        style={styles.modalOverlay}
        onPress={onClose}
        activeOpacity={1}
      >
        <View style={styles.modalBox}>
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              style={styles.modalOption}
              onPress={() => {
                onSelect(option);
                onClose();
              }}
            >
              <Text style={styles.modalOptionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar hidden={true} />
      <Text style={styles.title}>Profile Setup</Text>
      <Text style={styles.subtext1}>Welcome New User!</Text>
      <Text style={styles.subtext2}>
        Let's get to know you! Please complete your profile.
      </Text>

      {/* Full Name */}
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor="#1a1a1a"
        value={fullName}
        onChangeText={setFullName}
      />

      {/* Age */}
      <TextInput
        style={styles.input}
        placeholder="Age"
        placeholderTextColor="#1a1a1a"
        value={age}
        onChangeText={(val) => {
          if (/^\d*$/.test(val)) setAge(val);
        }}
        keyboardType="numeric"
        maxLength={3}
      />

      {/* Gender Dropdown */}
      <TouchableOpacity
        style={styles.input}
        onPress={() => setGenderModalVisible(true)}
        activeOpacity={0.7}
      >
        <Text style={gender ? styles.inputText : styles.placeholderText}>
          {gender || "Gender"}
        </Text>
        <Ionicons name="chevron-down" size={scale(18)} color="#aaa" />
      </TouchableOpacity>

      {/* Role Dropdown */}
      <TouchableOpacity
        style={styles.input}
        onPress={() => setRoleModalVisible(true)}
        activeOpacity={0.7}
      >
        <Text style={role ? styles.inputText : styles.placeholderText}>
          {role || "Role"}
        </Text>
        <Ionicons name="chevron-down" size={scale(18)} color="#aaa" />
      </TouchableOpacity>

      {/* Dialysis Type — only for Patient */}
      {role === "Patient" && (
        <TouchableOpacity
          style={styles.input}
          onPress={() => setDialysisModalVisible(true)}
          activeOpacity={0.7}
        >
          <Text
            style={dialysisType ? styles.inputText : styles.placeholderText}
          >
            {dialysisType || "Dialysis Type"}
          </Text>
          <Ionicons name="chevron-down" size={scale(18)} color="#aaa" />
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[styles.continueButton, loading && { opacity: 0.6 }]}
        onPress={handleContinue}
        disabled={loading}
      >
        <Text style={styles.continueButtonText}>
          {loading ? "Saving..." : "Continue"}
        </Text>
        <Ionicons name="chevron-forward" size={scale(20)} color="#ffffff" />
      </TouchableOpacity>

      {/* Modals */}
      <DropdownModal
        visible={genderModalVisible}
        options={GENDER_OPTIONS}
        onSelect={setGender}
        onClose={() => setGenderModalVisible(false)}
      />
      <DropdownModal
        visible={roleModalVisible}
        options={ROLE_OPTIONS}
        onSelect={(val) => {
          setRole(val);
          if (val !== "Patient") setDialysisType("");
        }}
        onClose={() => setRoleModalVisible(false)}
      />
      <DropdownModal
        visible={dialysisModalVisible}
        options={DIALYSIS_OPTIONS}
        onSelect={setDialysisType}
        onClose={() => setDialysisModalVisible(false)}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(60),
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  title: {
    fontFamily: "Montserrat",
    fontWeight: "bold",
    fontSize: scale(32),
  },
  subtext1: {
    fontFamily: "Montserrat",
    fontWeight: "bold",
    fontSize: scale(24),
    marginBottom: verticalScale(8),
  },
  subtext2: {
    fontFamily: "Montserrat",
    fontWeight: "bold",
    fontSize: scale(13),
    marginBottom: verticalScale(32),
    color: "#636363",
  },
  input: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#dadada",
    borderRadius: scale(30),
    paddingHorizontal: scale(20),
    height: verticalScale(52),
    marginBottom: verticalScale(16),
    backgroundColor: "#fff",
    fontSize: scale(12),
    fontWeight: "bold",
    color: "#6d6d6d",
  },
  inputText: {
    fontSize: scale(14),
    color: "#6d6d6d",
    fontWeight: "bold",
  },
  placeholderText: {
    fontSize: scale(14),
    color: "#1a1a1a",
    fontWeight: "bold",
  },
  continueButton: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    height: verticalScale(40),
    borderRadius: scale(20),
    marginTop: verticalScale(8),
  },
  continueButtonText: {
    color: "white",
    fontFamily: "Montserrat",
    fontWeight: "bold",
    fontSize: scale(14),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: scale(16),
    width: scale(280),
    paddingVertical: verticalScale(8),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  modalOption: {
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(24),
  },
  modalOptionText: {
    fontSize: scale(14),
    color: "#1a1a1a",
    fontWeight: "bold",
  },
});

export default SetupProfileScreen;
