import { useDatabase } from "@/context/database-context";
import { DebtorT } from "@/types";
import { updateDebtor } from "@/utils/db";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable } from "expo-router/build/views/Pressable";
import { Image } from "expo-image"
import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = Omit<DebtorT, "createdAt" | "updatedAt">;

export default function ProfileCard({ id, picture, firstName, lastName, status, gender, phone, workPlace }: Props) {
	const { loans, refetch } = useDatabase();
	const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`;
	const isSuspended = status === "Suspended";
	const suspension = isSuspended ? "Unsuspend" : "Suspend";
	const toggleSuspension = async () => {
		const s = loans.some((l) => l.status !== "settled") ? "Active" : "Inactive";
		await updateDebtor(id, { status: isSuspended ? s : "Suspended" });
		refetch("debtor");
	};
	const handleSuspension = () => {
		Alert.alert(
			"Suspension",
			`Suspended debtors will not get loans again. Only their outstanding loans remain. Do you want to ${suspension}?`,
			[
				{
					style: "cancel",
					text: "Cancel",
				},
				{
					style: "default",
					text: suspension,
					onPress: toggleSuspension,
				},
			],
		);
	};
	return (
		<View style={styles.profileCard}>
			<TouchableOpacity style={styles.editButton} onPress={() => router.push(`/(tabs)/(debtor)/edit?id=${id}`)}>
				<Ionicons name="pencil" size={18} color="#4F46E5" />
			</TouchableOpacity>

			<View style={styles.avatarContainer}>
				{picture ? <Image source={{ uri: picture }} style={styles.picture} contentFit="cover" /> : <Text style={styles.avatarText}>{initials}</Text>}
				<View
					style={[
						styles.statusIndicator,
						{ backgroundColor: status === "Active" ? "#10B981" : status === "Suspended" ? "#EF4444" : "#9CA3AF" },
					]}
				/>
			</View>
			<Text style={styles.nameText}>
				{firstName} {lastName}
			</Text>

			<View style={styles.badgeContainer}>
				<View
					style={[styles.badge, { backgroundColor: status === "Active" ? "#D1FAE5" : status === "Suspended" ? "#FEE2E2" : "#F3F4F6" }]}
				>
					<Text style={[styles.badgeText, { color: status === "Active" ? "#065F46" : status === "Suspended" ? "#991B1B" : "#374151" }]}>
						{status}
					</Text>
				</View>
				<View style={styles.badge}>
					<Ionicons name={gender === "m" ? "male" : "female"} size={12} color="#4F46E5" />
					<Text style={[styles.badgeText, { color: "#4F46E5", marginLeft: 4 }]}>{gender === "m" ? "Male" : "Female"}</Text>
				</View>
			</View>

			<View style={styles.contactInfo}>
				<View style={styles.infoRow}>
					<View style={styles.iconBox}>
						<Ionicons name="call" size={16} color="#4F46E5" />
					</View>
					<Text style={styles.infoText}>{phone}</Text>
				</View>
				<View style={styles.infoRow}>
					<View style={styles.iconBox}>
						<Ionicons name="briefcase" size={16} color="#4F46E5" />
					</View>
					<Text style={styles.infoText}>{workPlace}</Text>
				</View>
			</View>

			<Pressable style={{ ...styles.suspendContainer, backgroundColor: isSuspended ? "#374151" : "#991B1B" }} onPress={handleSuspension}>
				<Text style={styles.suspendText}>{suspension}</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	picture: {
		width: 100,
		height: 100,
		borderRadius: 50,
		borderColor: "#ddd",
		borderWidth: 2,
	},
	profileCard: {
		backgroundColor: "#FFFFFF",
		borderRadius: 24,
		padding: 24,
		alignItems: "center",
		elevation: 8,
		shadowColor: "#4F46E5",
		shadowOffset: { width: 0, height: 8 },
		shadowOpacity: 0.1,
		shadowRadius: 16,
		marginBottom: 24,
	},
	editButton: {
		position: "absolute",
		top: 16,
		right: 16,
		width: 36,
		height: 36,
		borderRadius: 18,
		backgroundColor: "#EEF2FF",
		justifyContent: "center",
		alignItems: "center",
		zIndex: 1,
	},
	avatarContainer: {
		justifyContent: "center",
		alignItems: "center",
		marginBottom: 16,
		position: "relative",
	},
	avatarText: {
		fontSize: 32,
		fontWeight: "800",
		color: "#4F46E5",
	},
	statusIndicator: {
		position: "absolute",
		bottom: 2,
		right: 2,
		width: 16,
		height: 16,
		borderRadius: 8,
		borderWidth: 3,
		borderColor: "#FFFFFF",
	},
	nameText: {
		fontSize: 24,
		fontWeight: "800",
		color: "#111827",
		marginBottom: 12,
	},
	badgeContainer: {
		flexDirection: "row",
		gap: 8,
		marginBottom: 24,
	},
	badge: {
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 12,
		backgroundColor: "#F3F4F6",
	},
	badgeText: {
		fontSize: 12,
		fontWeight: "600",
	},
	contactInfo: {
		width: "100%",
		gap: 12,
	},
	infoRow: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#F9FAFB",
		padding: 12,
		borderRadius: 16,
		gap: 12,
	},
	iconBox: {
		width: 32,
		height: 32,
		borderRadius: 10,
		backgroundColor: "#EEF2FF",
		justifyContent: "center",
		alignItems: "center",
	},
	infoText: {
		fontSize: 14,
		color: "#4B5563",
		fontWeight: "500",
		flex: 1,
	},
	suspendContainer: {
		borderRadius: 10,
		width: "100%",
		padding: 12,
		marginTop: 18,
	},
	suspendText: {
		color: "#fff",
		textAlign: "center",
		fontWeight: "600",
	},
});
