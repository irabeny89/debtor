import { useRouter, useLocalSearchParams } from "expo-router";
import React from "react";
import useLoan from "@/hooks/use-loan";
import LoanForm, { LoanFormData } from "@/components/loan/loan-form";
import { useDatabase } from "@/context/database-context";
import { Alert } from "react-native";
import { updateLoan } from "@/utils/db";

export default function EditLoanScreen() {
	const router = useRouter();
	const { id } = useLocalSearchParams<{ id: string }>();
	const loanId = Number(id);
	const loan = useLoan(loanId);
	const { refetch } = useDatabase();

	const handleSave = async (data: LoanFormData) => {
		try {
			if (loan) {
				await updateLoan(loanId, {
					debtorId: data.selectedDebtor,
					amount: parseFloat(data.amount) * 100, // assuming cents
					interest: parseFloat(data.interest) / 100,
					lateFeeCycle: parseInt(data.duration, 10),
					lateFeeRate: parseFloat(data.lateFee) / 100,
					updatedAt: new Date(),
				});
			}
			refetch("loan")
			router.back();
		} catch (e) {
			console.error("failed to submit loan edit:", e);
			Alert.alert("Edit Failed", "Failed to submit edited loan");
		}
	};

	return (
		<LoanForm
			initialValues={
				loan
					? {
							selectedDebtor: loan.debtorId,
							amount: (loan.amount / 100).toString(),
							interest: (loan.interest * 100).toString(),
							duration: loan.lateFeeCycle.toString(),
							lateFee: (loan.lateFeeRate * 100).toString(),
						}
					: undefined
			}
			onSubmit={handleSave}
			submitButtonText="Update Loan"
			updatedAt={loan?.updatedAt}
		/>
	);
}
