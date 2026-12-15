import useDebtorList from "@/hooks/use-debtor-list";
import { debounce } from "@/utils";
import { useState, useCallback, useEffect, Dispatch, SetStateAction } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import SearchInput from "./search-input";
import { DebtorT } from "@/types";

type Props = {
	selectedDebtor: number;
	setSelectedDebtor: Dispatch<SetStateAction<number>>;
};
const renderDebtor = (selectedDebtor: number, setSelectedDebtor: (id: number) => void) => (debtor: DebtorT) => {
	const isActive = selectedDebtor === debtor.id;
	return (
		<TouchableOpacity
			key={debtor.id}
			style={[styles.debtorBubble, isActive && styles.debtorBubbleActive]}
			onPress={() => setSelectedDebtor(debtor.id)}
		>
			<View style={[styles.debtorAvatar, isActive && styles.debtorAvatarActive]}>
				<Text style={[styles.debtorAvatarText, isActive && styles.debtorAvatarTextActive]}>
					{(debtor.firstName?.[0] || "") + (debtor.lastName?.[0] || "")}
				</Text>
			</View>
			<View>
				<Text style={[styles.debtorName, isActive && styles.debtorNameActive]}>{debtor.firstName}</Text>
				<Text style={[styles.debtorName, isActive && styles.debtorNameActive]}>{debtor.lastName}</Text>
			</View>
		</TouchableOpacity>
	);
};

export default function DebtorSelector({ selectedDebtor, setSelectedDebtor }: Props) {
	const [debtorName, setDebtorName] = useState("");
	const debtorList = useDebtorList();
	const [debtors, setDebtors] = useState(debtorList);
	const updateDebtorName = useCallback(() => {
		const searchTerm = debtorName.trim().toLowerCase();
		if (!searchTerm) setDebtors(debtorList);
		else {
			const check = (d: DebtorT) => {
				const inFName = d.firstName.toLowerCase().includes(searchTerm);
				const inLName = d.lastName.toLowerCase().includes(searchTerm);
				return inFName || inLName;
			};
			const update = debtorList.filter(check);
			setDebtors(update);
		}
	}, [debtorName]);
	useEffect(() => {
		debounce(updateDebtorName)();
	}, [debtorName]);

	return (
		<View style={styles.section}>
			<View style={styles.debtorLabelRow}>
				<Text style={styles.sectionTitle}>Select Debtor</Text>
				<SearchInput placeholder="Find Name" onChange={setDebtorName} text={debtorName} containerStyle={styles.debtorSearch} />
			</View>
			<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.debtorList}>
				{debtors.map(renderDebtor(selectedDebtor, setSelectedDebtor))}
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	section: {
		marginBottom: 24,
	},
	sectionTitle: {
		fontSize: 16,
		fontWeight: "700",
		color: "#111827",
	},
	debtorLabelRow: {
		display: "flex",
		gap: 16,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		paddingHorizontal: 16,
		paddingBottom: 10,
	},
	debtorSearch: {
		flex: 1,
	},
	debtorList: {
		paddingHorizontal: 24,
		gap: 16,
	},
	debtorBubble: {
		alignItems: "center",
		width: 72,
		gap: 8,
	},
	debtorBubbleActive: {
		opacity: 1,
	},
	debtorAvatar: {
		width: 64,
		height: 64,
		borderRadius: 32,
		backgroundColor: "#FFFFFF",
		justifyContent: "center",
		alignItems: "center",
		borderWidth: 2,
		borderColor: "transparent",
		elevation: 2,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.05,
		shadowRadius: 8,
	},
	debtorAvatarActive: {
		borderColor: "#4F46E5",
		backgroundColor: "#EEF2FF",
	},
	debtorAvatarText: {
		fontSize: 20,
		fontWeight: "700",
		color: "#6B7280",
	},
	debtorAvatarTextActive: {
		color: "#4F46E5",
	},
	debtorName: {
		fontSize: 13,
		fontWeight: "600",
		color: "#6B7280",
		textAlign: "center",
	},
	debtorNameActive: {
		color: "#4F46E5",
	},
	amountSection: {
		backgroundColor: "#4F46E5",
		marginHorizontal: 24,
		borderRadius: 24,
		padding: 24,
		alignItems: "center",
		marginBottom: 24,
		elevation: 8,
		shadowColor: "#4F46E5",
		shadowOffset: { width: 0, height: 8 },
		shadowOpacity: 0.25,
		shadowRadius: 16,
	},
});
