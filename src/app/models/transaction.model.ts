export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  type: 'Debit' | 'Credit';
  amount: number;
  merchant: string;
  category: string;
}

export interface NewTransaction {
  accountId: string;
  date: string;
  type: 'Debit' | 'Credit';
  amount: number;
  merchant: string;
  category: string;
}

export interface MonthlyInsight {
  yearMonth: string;
  totalDebit: number;
  totalCredit: number;
  topCategory: string;
}
