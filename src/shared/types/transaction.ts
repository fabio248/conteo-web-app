export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
  TRANSFER = 'TRANSFER',
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: Date;
  categoryId: string | null;
  userId: string;
  fromAccountId: string | null;
  toAccountId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
