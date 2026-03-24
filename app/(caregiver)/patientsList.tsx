import PatientCard2 from "@/components/PatientCard2";
import { mockUsersStatic } from "@/Data/mockUser";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale, verticalScale } from "react-native-size-matters";

const PatientsList = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const filtered = mockUsersStatic.filter((u) =>
    u.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Patient Lists</Text>
          <Text style={styles.subtitle}>
            {mockUsersStatic.length} patients total
          </Text>
        </View>
        <TouchableOpacity style={styles.addBtn} activeOpacity={0.85}>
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: scale(20),
  },

  // ── Header ──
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

  // ── Search ──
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

  // ── List ──
  listContent: {
    gap: scale(10),
    paddingBottom: verticalScale(40),
  },

  // ── Empty ──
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

export default PatientsList;
