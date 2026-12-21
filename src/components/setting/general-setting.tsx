import React, { useEffect, useMemo, useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getSettings, toggleNotifyDaily } from "@/utils/db";
import { SettingT } from "@/types";
import { disableDailyNotification, setupDefaultDailyNotification } from "@/utils/notify";

export default function GeneralSetting() {
	const [settings, setSettings] = useState<SettingT | null>(null);
	const notifyStatus = useMemo(() => (settings?.notifyDaily ? "Enabled" : "Disabled"), [settings?.notifyDaily]);
	const toggleNotification = async () => {
		const t = await toggleNotifyDaily();
		if (t) await setupDefaultDailyNotification();
		else await disableDailyNotification();
		if (settings) setSettings({ ...settings, notifyDaily: t });
	};
	const handleNotification = () => {
		if (settings) {
			const btnLabel = settings.notifyDaily ? "Disable" : "Enable";
			Alert.alert("Notification", `${btnLabel} daily reminder schedule`, [
				{ style: "cancel", text: "Cancel" },
				{ style: "default", text: btnLabel, onPress: toggleNotification },
			]);
		} else console.warn("settings value is undefined");
	};
	useEffect(() => {
		getSettings()
			.then((s) => {
				if (s) setSettings(s);
				else console.warn("settings not found");
			})
			.catch((e) => {
				console.log("failed to get settings from db:", e);
			});
	}, []);
	return (
		<View style={styles.section}>
			<Text style={styles.sectionHeader}>General Settings</Text>

			<TouchableOpacity style={styles.settingRow}>
				<View style={styles.settingLeft}>
					<View style={[styles.iconBox, { backgroundColor: "#EEF2FF" }]}>
						<Ionicons name="cash-outline" size={20} color="#4F46E5" />
					</View>
					<Text style={styles.settingLabel}>Default Currency</Text>
				</View>
				<View style={styles.settingRight}>
					<Text style={styles.settingValue}>NGN (₦)</Text>
					<Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
				</View>
			</TouchableOpacity>

			<TouchableOpacity style={styles.settingRow} onPress={handleNotification}>
				<View style={styles.settingLeft}>
					<View style={[styles.iconBox, { backgroundColor: "#ECFDF5" }]}>
						<Ionicons name="notifications-outline" size={20} color="#10B981" />
					</View>
					<Text style={styles.settingLabel}>Notifications</Text>
				</View>
				<View style={styles.settingRight}>
					<Text style={styles.settingValue}>{notifyStatus}</Text>
					<Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
				</View>
			</TouchableOpacity>

			<TouchableOpacity style={styles.settingRow}>
				<View style={styles.settingLeft}>
					<View style={[styles.iconBox, { backgroundColor: "#FEF2F2" }]}>
						<Ionicons name="shield-checkmark-outline" size={20} color="#EF4444" />
					</View>
					<Text style={styles.settingLabel}>Security & Privacy</Text>
				</View>
				<View style={styles.settingRight}>
					<Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
				</View>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	section: {
		marginBottom: 28,
	},
	sectionHeader: {
		fontSize: 14,
		fontWeight: "700",
		color: "#6B7280",
		textTransform: "uppercase",
		letterSpacing: 0.8,
		marginBottom: 12,
		paddingLeft: 4,
	},
	settingRow: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		backgroundColor: "#FFFFFF",
		padding: 16,
		borderRadius: 20,
		marginBottom: 10,
		elevation: 2,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.03,
		shadowRadius: 6,
	},
	settingLeft: {
		flexDirection: "row",
		alignItems: "center",
		gap: 14,
	},
	iconBox: {
		width: 40,
		height: 40,
		borderRadius: 12,
		justifyContent: "center",
		alignItems: "center",
	},
	settingLabel: {
		fontSize: 15,
		fontWeight: "600",
		color: "#374151",
	},
	settingRight: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
	},
	settingValue: {
		fontSize: 14,
		color: "#6B7280",
		fontWeight: "500",
	},
});
