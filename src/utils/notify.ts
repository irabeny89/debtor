import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const channelId = "due-loans";

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldShowBanner: true,
		shouldShowList: true,
		shouldPlaySound: true,
		shouldSetBadge: true,
	}),
});

export async function requestNotificationPermissions(): Promise<boolean> {
	if (Platform.OS === "android") {
		await Notifications.setNotificationChannelAsync(channelId, {
			name: "Overdue Loan Alerts",
			importance: Notifications.AndroidImportance.HIGH,
			vibrationPattern: [0, 250, 250, 250],
			lightColor: "#10B981",
		});
	}

	const isAllowed = (res: Notifications.NotificationPermissionsStatus): boolean => {
		if (Platform.OS === "ios") {
			return (
				res.ios?.status === Notifications.IosAuthorizationStatus.AUTHORIZED ||
				res.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL
			);
		}
		// On Android, importance > NONE (0) means notifications are enabled
		return (res.android?.importance ?? 0) > Notifications.AndroidImportance.NONE;
	};

	const existing = await Notifications.getPermissionsAsync();
	if (isAllowed(existing)) return true;

	const requested = await Notifications.requestPermissionsAsync();
	return isAllowed(requested);
}

export async function scheduleOverdueNotification(params: {
	debtorName: string;
	amount: string; // e.g., "₦50,000"
	dueDate: Date;
}): Promise<string | null> {
	const hasPermission = await requestNotificationPermissions();
	if (!hasPermission) return null;

	// Trigger at 9:00 AM the morning after the due date passes
	const date = new Date(params.dueDate);
	date.setDate(date.getDate() + 1);
	date.setHours(9, 0, 0, 0);

	if (date.getTime() <= Date.now()) return null;

	const notificationId = await Notifications.scheduleNotificationAsync({
		content: {
			title: "Loan Overdue",
			body: `${params.debtorName}'s loan of ${params.amount} has exceeded its due date.`,
			sound: true,
			data: { debtorName: params.debtorName },
		},
		trigger: {
			type: Notifications.SchedulableTriggerInputTypes.DATE,
			date,
			channelId,
		},
	});

	return notificationId;
}

export async function cancelLoanNotification(notificationId?: string | null) {
	if (!notificationId) return;
	await Notifications.cancelScheduledNotificationAsync(notificationId);
}

// == Daily notifications

const DAILY_REMINDER_ID = "daily-debtor-reminder";

export async function setupDefaultDailyNotification(hour = 9, minute = 0): Promise<boolean> {
	const channelId = "daily-reminders";
	if (Platform.OS === "android") {
		await Notifications.setNotificationChannelAsync(channelId, {
			name: "Daily Loan Reminders",
			importance: Notifications.AndroidImportance.HIGH,
			vibrationPattern: [0, 250, 250, 250],
			lightColor: "#10B981",
		});
	}

	// 1. Check & request OS permission
	const isAllowed = (res: Notifications.NotificationPermissionsStatus): boolean => {
		if (Platform.OS === "ios") {
			return (
				res.ios?.status === Notifications.IosAuthorizationStatus.AUTHORIZED ||
				res.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL
			);
		}
		return (res.android?.importance ?? 0) > Notifications.AndroidImportance.NONE;
	};

	const existing = await Notifications.getPermissionsAsync();
	if (!isAllowed(existing)) {
		const requested = await Notifications.requestPermissionsAsync();
		if (!isAllowed(requested)) return false;
	}

	// 2. Schedule the daily reminder (reusing the same identifier prevents duplicates)
	await Notifications.scheduleNotificationAsync({
		identifier: DAILY_REMINDER_ID,
		content: {
			title: "Debtor Daily Check",
			body: "Check your debtors and follow up on any overdue loans today.",
			sound: true,
		},
		trigger: {
			type: Notifications.SchedulableTriggerInputTypes.DAILY,
			hour,
			minute,
			channelId,
		},
	});

	return true;
}

// Optional: Call this if you add a "Daily Reminders" toggle in your app settings
export async function disableDailyNotification() {
	await Notifications.cancelScheduledNotificationAsync(DAILY_REMINDER_ID);
}
