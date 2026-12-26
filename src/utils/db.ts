import * as SQLite from "expo-sqlite";
import { DebtorT, LoanT, SettingT } from "@/types";
import { mockDebtors } from "@/data/debtor";
import { mockLoans } from "@/data/loan";

const DB_NAME = "debtors.db";
let db: SQLite.SQLiteDatabase | null = null;

export async function getDbConnection() {
	if (!db) {
		db = await SQLite.openDatabaseAsync(DB_NAME);
	}
	return db;
}

export async function initDb() {
	const db = await getDbConnection();

	// Create Debtors Table
	await db.execAsync(`
    CREATE TABLE IF NOT EXISTS debtors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      picture TEXT DEFAULT '',
      firstName TEXT NOT NULL,
      lastName TEXT NOT NULL,
      gender TEXT NOT NULL,
      phone TEXT NOT NULL,
      workPlace TEXT NOT NULL,
      status TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
  `);

	// Create Loans Table
	await db.execAsync(`
    CREATE TABLE IF NOT EXISTS loans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      debtorId INTEGER NOT NULL,
      amount INTEGER NOT NULL,
      currency TEXT NOT NULL,
      interest REAL NOT NULL,
      dueDate TEXT NOT NULL,
      lateFeeRate REAL NOT NULL,
      lateFeeCycle INTEGER NOT NULL,
      status TEXT NOT NULL,
      settledAt TEXT,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY (debtorId) REFERENCES debtors (id) ON DELETE CASCADE
    );
  `);

	// Create Settings tables
	const now = new Date().toISOString();
	await db.execAsync(`
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      notifyDaily INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
    INSERT OR IGNORE INTO settings (id, notifyDaily, createdAt, updatedAt)
    VALUES (1, 1, '${now}', '${now}');
  `);
}

// Map db row to DebtorT
function mapDebtor(row: any): DebtorT {
	return {
		...row,
		createdAt: new Date(row.createdAt),
		updatedAt: new Date(row.updatedAt),
	};
}

// Map db row to LoanT
function mapLoan(row: any): LoanT {
	return {
		...row,
		dueDate: new Date(row.dueDate),
		settledAt: row.settledAt ? new Date(row.settledAt) : undefined,
		createdAt: new Date(row.createdAt),
		updatedAt: new Date(row.updatedAt),
	};
}

// Debtor DB Methods
export async function fetchDebtors() {
	const db = await getDbConnection();
	const rows = await db.getAllAsync("SELECT * FROM debtors ORDER BY firstName ASC;");
	return rows.map(mapDebtor);
}

export async function fetchDebtor(id: number) {
	const db = await getDbConnection();
	const r = await db.getFirstAsync<DebtorT>(`SELECT * FROM debtors WHERE id = ?;`, id);
	return mapDebtor(r);
}

export async function insertDebtor(debtor: Omit<DebtorT, "id" | "createdAt" | "updatedAt">): Promise<DebtorT> {
	const db = await getDbConnection();
	const now = new Date().toISOString();
	const result = await db.runAsync(
		`INSERT INTO debtors (picture, firstName, lastName, gender, phone, workPlace, status, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
		[debtor.picture ?? "", debtor.firstName, debtor.lastName, debtor.gender, debtor.phone, debtor.workPlace, debtor.status, now, now],
	);

	return {
		id: result.lastInsertRowId,
		...debtor,
		createdAt: new Date(now),
		updatedAt: new Date(now),
	};
}

export async function updateDebtor(id: number, debtor: Partial<DebtorT>) {
	const db = await getDbConnection();
	const now = new Date().toISOString();

	// Dynamically build update query
	const fields: string[] = [];
	const params: any[] = [];

	Object.entries(debtor).forEach(([key, val]) => {
		if (key !== "id" && key !== "createdAt" && key !== "updatedAt") {
			fields.push(`${key} = ?`);
			params.push(val instanceof Date ? val.toISOString() : val);
		}
	});

	fields.push("updatedAt = ?");
	params.push(now);
	params.push(id);

	await db.runAsync(`UPDATE debtors SET ${fields.join(", ")} WHERE id = ?;`, params);
}

export async function deleteDebtor(id: number) {
	const db = await getDbConnection();
	// Cascade delete loans for this debtor
	await db.runAsync("DELETE FROM loans WHERE debtorId = ?;", [id]);
	await db.runAsync("DELETE FROM debtors WHERE id = ?;", [id]);
}

// Loan DB Methods
export async function fetchLoans() {
	const db = await getDbConnection();
	const rows = await db.getAllAsync("SELECT * FROM loans ORDER BY createdAt DESC;");
	return rows.map(mapLoan);
}

export async function fetchLoan(id: number) {
	const db = await getDbConnection();
	const l = await db.getFirstAsync<LoanT>(`SELECT * FROM loans WHERE id = ?;`, id);
	return mapLoan(l);
}

export async function insertLoan(loan: Omit<LoanT, "id" | "createdAt" | "updatedAt">) {
	const db = await getDbConnection();
	const now = new Date().toISOString();
	const result = await db.runAsync(
		`INSERT INTO loans (debtorId, amount, currency, interest, dueDate, lateFeeRate, lateFeeCycle, status, settledAt, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
		[
			loan.debtorId,
			loan.amount,
			loan.currency,
			loan.interest,
			loan.dueDate.toISOString(),
			loan.lateFeeRate,
			loan.lateFeeCycle,
			loan.status,
			loan.settledAt ? loan.settledAt.toISOString() : null,
			now,
			now,
		],
	);

	return {
		id: result.lastInsertRowId,
		...loan,
		createdAt: new Date(now),
		updatedAt: new Date(now),
	};
}

export async function updateLoan(id: number, loan: Partial<LoanT>) {
	const db = await getDbConnection();
	const now = new Date().toISOString();

	const fields: string[] = [];
	const params: any[] = [];

	Object.entries(loan).forEach(([key, val]) => {
		if (key !== "id" && key !== "createdAt" && key !== "updatedAt") {
			fields.push(`${key} = ?`);
			if (val instanceof Date) {
				params.push(val.toISOString());
			} else if (typeof val === "boolean") {
				params.push(val ? 1 : 0);
			} else {
				params.push(val);
			}
		}
	});

	fields.push("updatedAt = ?");
	params.push(now);
	params.push(id);

	await db.runAsync(`UPDATE loans SET ${fields.join(", ")} WHERE id = ?;`, params);
}

export async function deleteLoanFromDb(id: number) {
	const db = await getDbConnection();
	await db.runAsync("DELETE FROM loans WHERE id = ?;", [id]);
}

// Settings

export async function getSettings() {
	const db = await getDbConnection();
	return await db.getFirstAsync<SettingT>("SELECT * FROM settings WHERE id = 1;");
}
export async function toggleNotifyDaily(): Promise<boolean> {
	const db = await getDbConnection();
	const row = await db.getFirstAsync<Pick<SettingT, "notifyDaily">>(
		"UPDATE settings SET notifyDaily = NOT notifyDaily RETURNING notifyDaily;",
	);

	// Convert SQLite's 0 | 1 back to a JS boolean
	return Boolean(row?.notifyDaily);
}

export async function restoreDb(debtors: DebtorT[], loans: LoanT[]) {
	const db = await getDbConnection();

	// Clear tables
	await db.runAsync("DELETE FROM loans;");
	await db.runAsync("DELETE FROM debtors;");

	// Re-insert debtors
	for (const debtor of debtors) {
		await db.runAsync(
			`INSERT INTO debtors (id, firstName, lastName, gender, phone, workPlace, status, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
			[
				debtor.id,
				debtor.firstName,
				debtor.lastName,
				debtor.gender,
				debtor.phone,
				debtor.workPlace,
				debtor.status,
				debtor.createdAt instanceof Date ? debtor.createdAt.toISOString() : new Date(debtor.createdAt).toISOString(),
				debtor.updatedAt instanceof Date ? debtor.updatedAt.toISOString() : new Date(debtor.updatedAt).toISOString(),
			],
		);
	}

	// Re-insert loans
	for (const loan of loans) {
		await db.runAsync(
			`INSERT INTO loans (id, debtorId, amount, currency, interest, dueDate, lateFeeRate, lateFeeCycle, status, settledAt, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
			[
				loan.id,
				loan.debtorId,
				loan.amount,
				loan.currency,
				loan.interest,
				loan.dueDate instanceof Date ? loan.dueDate.toISOString() : new Date(loan.dueDate).toISOString(),
				loan.lateFeeRate,
				loan.lateFeeCycle,
				loan.status,
				loan.settledAt ? (loan.settledAt instanceof Date ? loan.settledAt.toISOString() : new Date(loan.settledAt).toISOString()) : null,
				loan.createdAt instanceof Date ? loan.createdAt.toISOString() : new Date(loan.createdAt).toISOString(),
				loan.updatedAt instanceof Date ? loan.updatedAt.toISOString() : new Date(loan.updatedAt).toISOString(),
			],
		);
	}
}

export async function clearDb() {
	const db = await getDbConnection();
	await db.runAsync("DELETE FROM loans;");
	await db.runAsync("DELETE FROM debtors;");
}

export async function seedDb() {
	await restoreDb(mockDebtors, mockLoans);
}

export async function importDebtorsListInDb(debtors: DebtorT[], replace: boolean) {
	const db = await getDbConnection();
	if (replace) {
		await db.runAsync("DELETE FROM loans;");
		await db.runAsync("DELETE FROM debtors;");
	}
	for (const d of debtors) {
		await db.runAsync(
			`INSERT INTO debtors (picture, firstName, lastName, gender, phone, workPlace, status, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
			[
				d.picture ?? "",
				d.firstName,
				d.lastName,
				d.gender,
				d.phone,
				d.workPlace,
				d.status,
				d.createdAt instanceof Date ? d.createdAt.toISOString() : new Date(d.createdAt).toISOString(),
				d.updatedAt instanceof Date ? d.updatedAt.toISOString() : new Date(d.updatedAt).toISOString(),
			],
		);
	}
}

export async function importLoansListInDb(loans: LoanT[], replace: boolean) {
	const db = await getDbConnection();
	if (replace) {
		await db.runAsync("DELETE FROM loans;");
	}
	for (const l of loans) {
		await db.runAsync(
			`INSERT INTO loans (debtorId, amount, currency, interest, dueDate, lateFeeRate, lateFeeCycle, status, settledAt, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
			[
				l.debtorId,
				l.amount,
				l.currency,
				l.interest,
				l.dueDate instanceof Date ? l.dueDate.toISOString() : new Date(l.dueDate).toISOString(),
				l.lateFeeRate,
				l.lateFeeCycle,
				l.status,
				l.settledAt ? (l.settledAt instanceof Date ? l.settledAt.toISOString() : new Date(l.settledAt).toISOString()) : null,
				l.createdAt instanceof Date ? l.createdAt.toISOString() : new Date(l.createdAt).toISOString(),
				l.updatedAt instanceof Date ? l.updatedAt.toISOString() : new Date(l.updatedAt).toISOString(),
			],
		);
	}
}
