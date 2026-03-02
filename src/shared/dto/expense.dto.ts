export interface CreateExpenseDto {
  /** Expense amount in the base currency */
  amount: number;
  /** Brief description of the expense */
  description: string;
  /** UUID of the associated category */
  categoryId: string;
  /** ISO 8601 date string for when the expense occurred */
  date: string;
}

export interface UpdateExpenseDto {
  /** Updated expense amount */
  amount?: number;
  /** Updated description */
  description?: string;
  /** Updated category UUID */
  categoryId?: string;
  /** Updated ISO 8601 date string */
  date?: string;
}

export interface ExpenseQueryDto {
  /** Page number for pagination (1-based) */
  page?: number;
  /** Number of items per page */
  limit?: number;
  /** Filter by category UUID */
  categoryId?: string;
  /** Filter expenses from this ISO 8601 date */
  startDate?: string;
  /** Filter expenses up to this ISO 8601 date */
  endDate?: string;
  /** Field to sort results by */
  sortBy?: 'date' | 'amount' | 'createdAt';
  /** Sort direction */
  sortOrder?: 'asc' | 'desc';
}
