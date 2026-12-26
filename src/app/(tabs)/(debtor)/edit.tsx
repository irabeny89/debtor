import { useRouter, useLocalSearchParams } from "expo-router";
import useDebtor from "@/hooks/use-debtor";
import DebtorForm, { DebtorFormData } from "@/components/debtor/debtor-form";
import { useDatabase } from "@/context/database-context";
import { updateDebtor } from "@/utils/db";

export default function EditDebtorScreen() {
	const router = useRouter();
	const { id } = useLocalSearchParams<{ id: string }>();
	const debtorId = Number(id);
	const debtor = useDebtor(debtorId);
	const { refetch } = useDatabase();

	const handleSave = async (data: DebtorFormData) => {
		if (debtor) {
			await updateDebtor(debtorId, data);
			refetch();
		}
		// Go back to the previous screen
		router.back();
	};

	return (
		<DebtorForm
			initialValues={
				debtor
					? {
							picture: debtor.picture ?? "",
							firstName: debtor.firstName,
							lastName: debtor.lastName,
							phone: debtor.phone,
							workPlace: debtor.workPlace,
							gender: debtor.gender as "m" | "f",
						}
					: undefined
			}
			onSubmit={handleSave}
			headerIcon="pencil"
			headerSubtitle="Update the debtor's details below."
			submitButtonText="Update Debtor"
			updatedAt={debtor?.updatedAt}
		/>
	);
}
