import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AmountCard from "@/components/loan/amount-card";
import DebtorBar from "@/components/loan/debtor-bar";
import LoanBreakdown from "@/components/loan/loan-breakdown";
import LoanPreference from "@/components/loan/loan-preference";
import ActionButtons from "@/components/loan/action-buttons";
import { useDatabase } from "@/context/database-context";
import { DebtorT, LoanT } from "@/types";

type ParamsT = {
	id: string;
};

export default function LoanDetailScreen() {
	const { id } = useLocalSearchParams<ParamsT>();
	const { findDebtor, findLoan } = useDatabase();
	const [debtor, setDebtor] = useState<DebtorT | null>(null);
	const [loan, setLoan] = useState<LoanT | null>(null);

	useEffect(() => {
		if (id) {
			findLoan(+id)
				.then(async (l) => {
					if (!l) console.warn("loan not found");
					else {
						const d = await findDebtor(l.debtorId);
						if (!d) console.warn("debtor not found. ID -", l.debtorId);
						setDebtor(d);
						setLoan(l);
					}
				})
				.catch((e) => console.error(`failed to find loan. ID - ${+id}:`, e));
		} else console.error("loan id not in route search parameter");
	}, []);

	if (!loan || !debtor) {
		return (
			<View style={styles.errorContainer}>
				<Ionicons name="alert-circle" size={48} color="#EF4444" />
				<Text style={styles.errorText}>Loan not found</Text>
			</View>
		);
	}

	return (
		<ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
			<AmountCard loan={loan} />
			<DebtorBar debtor={debtor} />
			<LoanBreakdown loan={loan} />
			<LoanPreference loan={loan} />
			<ActionButtons loan={loan} />
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#F9FAFB",
	},
	contentContainer: {
		padding: 20,
		paddingBottom: 150,
	},
	errorContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	errorText: {
		marginTop: 12,
		fontSize: 16,
		color: "#6B7280",
		fontWeight: "500",
	},
});
