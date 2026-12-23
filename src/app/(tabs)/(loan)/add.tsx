import { useRouter } from "expo-router";
import React from "react";
import LoanForm, { LoanFormData } from "@/components/loan/loan-form";
import { useDatabase } from "@/context/database-context";
import { Alert } from "react-native";
import { fetchDebtor, insertLoan, updateDebtor } from "@/utils/db";

export default function AddLoanScreen() {
	const router = useRouter();
	const { refetch } = useDatabase();

	const handleSave = async (data: LoanFormData) => {
		try {
			const d = await fetchDebtor(data.selectedDebtor);
			if (d.status === "Suspended") {
				Alert.alert("Failure", "You cannot grant loan to SUSPENDED debtor, unsuspend to continue.", [{ style: "default" }]);
			} else {
				const dueDate = new Date();
				dueDate.setDate(dueDate.getDate() + parseInt(data.duration, 10));
				await insertLoan({
					debtorId: data.selectedDebtor,
					amount: parseFloat(data.amount) * 100,
					currency: "NGN",
					interest: parseFloat(data.interest) / 100,
					dueDate,
					lateFeeRate: parseFloat(data.lateFee) / 100,
					lateFeeCycle: parseInt(data.duration, 10),
					status: "granted",
				});
				if (d.status !== "Active") await updateDebtor(d.id, { status: "Active" });
				await refetch()
				router.back();
			}
		} catch (e) {
			console.error("failed to save loan:", e);
			Alert.alert("Save Failed", "Failed to submit loan data");
		}
	};

	return <LoanForm onSubmit={handleSave} submitButtonText="Create Loan" />;
}
