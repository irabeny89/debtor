import { useRouter } from "expo-router";
import React from "react";
import LoanForm, { LoanFormData } from "@/components/loan/loan-form";
import { useDatabase } from "@/context/database-context";
import { scheduleOverdueNotification } from "@/utils/notify";
import { Alert } from "react-native";

export default function AddLoanScreen() {
	const router = useRouter();
	const { addLoan, updateDebtor, findDebtor } = useDatabase();

	const handleSave = async (data: LoanFormData) => {
		try {
			const dueDate = new Date();
			dueDate.setDate(dueDate.getDate() + parseInt(data.duration, 10));
			addLoan({
				debtorId: data.selectedDebtor,
				amount: parseFloat(data.amount) * 100,
				currency: "NGN",
				interest: parseFloat(data.interest) / 100,
				dueDate,
				lateFeeRate: parseFloat(data.lateFee) / 100,
				lateFeeCycle: parseInt(data.duration, 10),
				status: "granted",
				notifyOnDue: data.notify,
			});

			// Automatically set the debtor to Active status since they have a loan
			updateDebtor(data.selectedDebtor, { status: "Active" });
			// set reminder on request
			if (data.notify) {
				const d = findDebtor(data.selectedDebtor);
				await scheduleOverdueNotification({
					amount: data.amount,
					debtorName: `${d.firstName} ${d.lastName}`,
					dueDate,
				});
			}
			router.back();
		} catch (e) {
			console.error("failed to save loan:", e);
			Alert.alert("Save Failed", "Failed to submit loan data");
		}
	};

	return <LoanForm onSubmit={handleSave} submitButtonText="Create Loan" />;
}
