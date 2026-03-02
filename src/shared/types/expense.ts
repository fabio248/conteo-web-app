export interface Expense {
  id: string;
  amount: number;
  description: string;
  categoryId: string;
  userId: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExpenseSummary {
  totalAmount: number;
  expenseCount: number;
  byCategory: {
    categoryId: string;
    categoryName: string;
    total: number;
    count: number;
    percentage: number;
  }[];
  period: {
    start: Date;
    end: Date;
  };
}
