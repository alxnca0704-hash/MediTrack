import PatientCard2 from "@/components/PatientCard2";
import { mockUsersStatic, User } from "@/Data/mockUser";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";

// ── Dummy user pool (replace with Convex query) ───────────────────────────────
const ALL_USERS: User[] = [
  ...mockUsersStatic,
  {
    id: "7",
    name: "Clara Reyes",
    avatar: "https://i.pravatar.cc/150?img=7",
    dialysisType: "Peritoneal Dialysis",
    gender: "Female",
    age: 34,
  },
  {
    id: "8",
    name: "Marco Dela Cruz",
    avatar: "https://i.pravatar.cc/150?img=8",
    dialysisType: "Hemodialysis",
    gender: "Male",
    age: 50,
  },
  {
    id: "9",
    name: "Liza Navarro",
    avatar: "https://i.pravatar.cc/150?img=9",
    dialysisType: "Hemodialysis",
    gender: "Female",
    age: 42,
  },
];

const DIALYSIS_COLOR: Record<string, string> = {
  Hemodialysis: "#E53E3E",
  "Peritoneal Dialysis": "#3182CE",
};

// ── Modal Result Row (inline card — no PatientCard2 width constraint issues) ──
const ModalResultRow = ({
  item,
  onLink,
}: {
  item: User;
  onLink: (u: User) => void;
}) => (
  <View style={modal.resultCard}>
    {/* Avatar */}
    <Image source={{ uri: item.avatar }} style={modal.avatar} />

    {/* Info */}
    <View style={modal.info}>
      <Text style={modal.name}>{item.name}</Text>
      <Text style={modal.dialysis}>{item.dialysisType}</Text>
    </View>

    {/* Link button */}
    <TouchableOpacity
      style={modal.linkBtn}
      activeOpacity={0.8}
      onPress={() => onLink(item)}
    >
      <Ionicons name="person-add-outline" size={scale(13)} color="#fff" />
      <Text style={modal.linkBtnText}>Link</Text>
    </TouchableOpacity>
  </View>
);

// ── Add Patient Modal ──────────────────────────────────────────────────────────
const AddPatientModal = ({
  visible,
  linkedIds,
  onLink,
  onClose,
}: {
  visible: boolean;
  linkedIds: string[];
  onLink: (user: User) => void;
  onClose: () => void;
}) => {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");

  const results = ALL_USERS.filter(
    (u) =>
      !linkedIds.includes(u.id) &&
      u.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleLink = (user: User) => {
    onLink(user);
    setSearch("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      {/* Dim overlay */}
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={modal.overlay} />
      </TouchableWithoutFeedback>

      {/* Sheet */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={modal.sheetWrapper}
      >
        <View
          style={[
            modal.sheet,
            { paddingBottom: insets.bottom > 0 ? insets.bottom : scale(20) },
          ]}
        >
          {/* Handle */}
          <View style={modal.handle} />

          {/* Title row */}
          <View style={modal.titleRow}>
            <View>
              <Text style={modal.titleText}>Link a Patient</Text>
              <Text style={modal.subtitleText}>
                Search and add a user as your patient
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={modal.closeBtn}>
              <Ionicons name="close" size={scale(18)} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View style={modal.searchBox}>
            <Ionicons name="search-outline" size={scale(15)} color="#A2A2A2" />
            <TextInput
              style={modal.searchInput}
              placeholder="Search by name…"
              placeholderTextColor="#C4C4C4"
              value={search}
              onChangeText={setSearch}
              autoFocus
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch("")}>
                <Ionicons
                  name="close-circle"
                  size={scale(15)}
                  color="#C4C4C4"
                />
              </TouchableOpacity>
            )}
          </View>

          {/* Results */}
          <FlatList
            data={results}
            keyExtractor={(u) => u.id}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={modal.listContent}
            renderItem={({ item }) => (
              <ModalResultRow item={item} onLink={handleLink} />
            )}
            ListEmptyComponent={
              <View style={modal.emptyWrap}>
                <Ionicons
                  name="people-outline"
                  size={scale(34)}
                  color="#E5E7EB"
                />
                <Text style={modal.emptyText}>
                  {search.length > 0
                    ? "No users match your search"
                    : "All users are already linked"}
                </Text>
              </View>
            }
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

// ── Screen ─────────────────────────────────────────────────────────────────────
const PatientsList = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [patients, setPatients] = useState<User[]>(mockUsersStatic);

  const filtered = patients.filter((u) =>
    u.name.toLowerCase().includes(query.toLowerCase()),
  );

  const handleLink = (user: User) => {
    setPatients((prev) => [...prev, user]);
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Patient Lists</Text>
          <Text style={styles.subtitle}>{patients.length} patients total</Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          activeOpacity={0.85}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="person-add-outline" size={scale(14)} color="#fff" />
          <Text style={styles.addBtnText}>Add Patients</Text>
        </TouchableOpacity>
      </View>

      {/* ── Search ── */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={scale(16)} color="#A2A2A2" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search patients…"
          placeholderTextColor="#C4C4C4"
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery("")}>
            <Ionicons name="close-circle" size={scale(16)} color="#C4C4C4" />
          </TouchableOpacity>
        )}
      </View>

      {/* ── List ── */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PatientCard2
            name={item.name}
            avatar={item.avatar}
            role={item.dialysisType}
            onPress={() => {
              // router.push(`/(caregiver)/patient/${item.id}`);
            }}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={scale(36)} color="#D1D5DB" />
            <Text style={styles.emptyText}>No patients found</Text>
          </View>
        }
      />

      {/* ── Modal ── */}
      <AddPatientModal
        visible={modalVisible}
        linkedIds={patients.map((p) => p.id)}
        onLink={handleLink}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
};

// ── Screen Styles ──────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: scale(20),
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginTop: verticalScale(16),
    marginBottom: verticalScale(20),
  },
  title: {
    fontSize: scale(26),
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: scale(12),
    color: "#9CA3AF",
    marginTop: scale(2),
    fontWeight: "500",
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    backgroundColor: "#111827",
    paddingVertical: scale(9),
    paddingHorizontal: scale(14),
    borderRadius: scale(12),
    marginTop: scale(4),
  },
  addBtnText: {
    color: "#FFFFFF",
    fontSize: scale(12),
    fontWeight: "700",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: scale(14),
    paddingHorizontal: scale(14),
    paddingVertical: scale(10),
    marginBottom: verticalScale(16),
    gap: scale(8),
    shadowColor: "#b0b0b0",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: scale(13),
    color: "#111827",
    padding: 0,
  },
  listContent: {
    gap: scale(10),
    paddingBottom: verticalScale(40),
    alignItems: "center",
  },
  empty: {
    alignItems: "center",
    paddingTop: verticalScale(60),
    gap: scale(10),
  },
  emptyText: {
    fontSize: scale(14),
    color: "#9CA3AF",
    fontWeight: "500",
  },
});

// ── Modal Styles ───────────────────────────────────────────────────────────────
const modal = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  sheetWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  sheet: {
    backgroundColor: "#F9FAFB",
    borderTopLeftRadius: scale(28),
    borderTopRightRadius: scale(28),
    paddingHorizontal: scale(20),
    maxHeight: verticalScale(520),
  },
  handle: {
    width: scale(40),
    height: scale(4),
    backgroundColor: "#E5E7EB",
    borderRadius: scale(2),
    alignSelf: "center",
    marginTop: verticalScale(12),
    marginBottom: verticalScale(16),
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: verticalScale(14),
  },
  titleText: {
    fontSize: scale(18),
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.3,
  },
  subtitleText: {
    fontSize: scale(12),
    color: "#9CA3AF",
    marginTop: scale(2),
  },
  closeBtn: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: "#EFEFEF",
    alignItems: "center",
    justifyContent: "center",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: scale(12),
    paddingHorizontal: scale(12),
    paddingVertical: scale(10),
    marginBottom: verticalScale(12),
    gap: scale(8),
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    flex: 1,
    fontSize: scale(13),
    color: "#111827",
    padding: 0,
  },
  listContent: {
    gap: scale(10),
    paddingBottom: scale(4),
  },

  // ── Result card (same look as PatientCard2) ──
  resultCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    height: verticalScale(75),
    borderRadius: 20,
    paddingHorizontal: scale(12),
    shadowColor: "#b0b0b0",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 4,
  },
  avatar: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(50) / 2,
    backgroundColor: "#E5E7EB",
  },
  info: {
    flex: 1,
    marginLeft: scale(12),
    gap: scale(3),
  },
  name: {
    fontWeight: "bold",
    fontSize: scale(15),
    color: "#1a1a1a",
  },
  dialysis: {
    fontSize: scale(12),
    fontWeight: "500",
    color: "#9CA3AF",
  },
  linkBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    backgroundColor: "#111827",
    paddingVertical: scale(7),
    paddingHorizontal: scale(12),
    borderRadius: scale(10),
  },
  linkBtnText: {
    color: "#fff",
    fontSize: scale(12),
    fontWeight: "700",
  },
  emptyWrap: {
    alignItems: "center",
    paddingVertical: verticalScale(30),
    gap: scale(10),
  },
  emptyText: {
    fontSize: scale(13),
    color: "#9CA3AF",
    textAlign: "center",
  },
});

export default PatientsList;
