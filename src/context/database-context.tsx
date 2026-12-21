import React, { createContext, useContext, useState, useEffect } from "react";
import { DebtorT, LoanT } from "@/types";
import {
	initDb,
	fetchDebtors,
	fetchDebtor,
	fetchLoans,
	fetchLoan,
	insertDebtor,
	updateDebtorInDb,
	deleteDebtorFromDb,
	insertLoan,
	updateLoanInDb,
	deleteLoanFromDb,
	restoreDb,
	clearDb,
	seedDb,
	importDebtorsListInDb,
	importLoansListInDb,
} from "@/utils/db";

type RefetchDataT = "debtor" | "loan";
type DatabaseContextT = {
	debtors: DebtorT[];
	loans: LoanT[];
	findDebtor: (id: number) => Promise<DebtorT | null>;
	findLoan: (id: number) => Promise<LoanT | null>;
	addDebtor: (debtor: Omit<DebtorT, "id" | "createdAt" | "updatedAt">) => Promise<DebtorT>;
	updateDebtor: (id: number, debtor: Partial<DebtorT>) => Promise<void>;
	deleteDebtor: (id: number) => Promise<void>;
	addLoan: (loan: Omit<LoanT, "id" | "createdAt" | "updatedAt">) => Promise<LoanT>;
	updateLoan: (id: number, loan: Partial<LoanT>) => Promise<void>;
	deleteLoan: (id: number) => Promise<void>;
	refetch: (data?: RefetchDataT) => Promise<void>;
	restoreDatabase: (debtors: DebtorT[], loans: LoanT[]) => Promise<void>;
	clearDatabase: () => Promise<void>;
	seedDatabase: () => Promise<void>;
	importDebtors: (debtors: DebtorT[], replace: boolean) => Promise<void>;
	importLoans: (loans: LoanT[], replace: boolean) => Promise<void>;
};

const DatabaseContext = createContext<DatabaseContextT | undefined>(undefined);

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
	const [debtors, setDebtors] = useState<DebtorT[]>([]);
	const [loans, setLoans] = useState<LoanT[]>([]);
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		const init = async () => {
			await initDb();
			await refetch();
			setIsReady(true);
		};
		init().catch((e) => {
			console.error("Database initialization failed:", e);
		});
	}, []);

	const refetch = async (data?: "debtor" | "loan") => {
		if (data == "debtor") {
			const d = await fetchDebtors();
			setDebtors(d);
		} else if (data == "loan") {
			const l = await fetchLoans();
			setLoans(l);
		} else {
			const l = await fetchLoans();
			const d = await fetchDebtors();
			setDebtors(d);
			setLoans(l);
		}
	};

	const addDebtor = async (debtorData: Omit<DebtorT, "id" | "createdAt" | "updatedAt">) => {
		const newDebtor = await insertDebtor(debtorData);
		setDebtors((prev) => [...prev, newDebtor].sort((a, b) => a.firstName.localeCompare(b.firstName)));
		return newDebtor;
	};

	const findDebtor = async (id: number) => {
		const d = await fetchDebtor(id);
		return d;
	};

	const updateDebtor = async (id: number, debtorData: Partial<DebtorT>) => {
		await updateDebtorInDb(id, debtorData);
		setDebtors((prev) => prev.map((d) => (d.id === id ? { ...d, ...debtorData, updatedAt: new Date() } : d)));
	};

	const deleteDebtor = async (id: number) => {
		await deleteDebtorFromDb(id);
		setDebtors((prev) => prev.filter((d) => d.id !== id));
		setLoans((prev) => prev.filter((l) => l.debtorId !== id));
	};

	const addLoan = async (loanData: Omit<LoanT, "id" | "createdAt" | "updatedAt">) => {
		const newLoan = await insertLoan(loanData);
		setLoans((prev) => [newLoan, ...prev]);
		return newLoan;
	};

	const findLoan = async (id: number) => {
		const d = await fetchLoan(id);
		return d;
	};

	const updateLoan = async (id: number, loanData: Partial<LoanT>) => {
		await updateLoanInDb(id, loanData);
		setLoans((prev) => prev.map((l) => (l.id === id ? { ...l, ...loanData, updatedAt: new Date() } : l)));
	};

	const deleteLoan = async (id: number) => {
		await deleteLoanFromDb(id);
		setLoans((prev) => prev.filter((l) => l.id !== id));
	};

	const restoreDatabase = async (restoredDebtors: any[], restoredLoans: any[]) => {
		await restoreDb(restoredDebtors, restoredLoans);
		await refetch();
	};

	const clearDatabase = async () => {
		await clearDb();
		await refetch();
	};

	const seedDatabase = async () => {
		await seedDb();
		await refetch();
	};

	const importDebtors = async (debtorsList: any[], replace: boolean) => {
		await importDebtorsListInDb(debtorsList, replace);
		await refetch();
	};

	const importLoans = async (loansList: any[], replace: boolean) => {
		await importLoansListInDb(loansList, replace);
		await refetch();
	};

	if (!isReady) {
		return null; // Or a splash screen
	}

	return (
		<DatabaseContext.Provider
			value={{
				debtors,
				loans,
				findDebtor,
				findLoan,
				addDebtor,
				updateDebtor,
				deleteDebtor,
				addLoan,
				updateLoan,
				deleteLoan,
				refetch,
				restoreDatabase,
				clearDatabase,
				seedDatabase,
				importDebtors,
				importLoans,
			}}
		>
			{children}
		</DatabaseContext.Provider>
	);
}

export function useDatabase() {
	const context = useContext(DatabaseContext);
	if (context === undefined) {
		throw new Error("useDatabase must be used within a DatabaseProvider");
	}
	return context;
}
