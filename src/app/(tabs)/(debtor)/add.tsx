import { useRouter } from "expo-router";
import DebtorForm, { DebtorFormData } from "@/components/debtor/debtor-form";
import { useDatabase } from "@/context/database-context";
import { insertDebtor } from "@/utils/db";

export default function AddDebtorScreen() {
	const router = useRouter();
	const { refetch } = useDatabase();

	const handleSave = async (data: DebtorFormData) => {
		await insertDebtor({
			...data,
			status: "Inactive",
		});
		refetch("debtor");
		router.back();
	};

	return (
		<DebtorForm
			onSubmit={handleSave}
			headerIcon="person-add"
			headerSubtitle="Enter the debtor's details below to add them to your record."
			submitButtonText="Save Debtor"
		/>
	);
}
