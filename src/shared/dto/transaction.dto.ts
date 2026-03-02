import type { TransactionType } from '../types/transaction';

export interface CreateTransactionDto {
  /** Type of transaction */
  type: TransactionType;
  /** Transaction amount (must be positive) */
  amount: number;
  /** Brief description of the transaction */
  description: string;
  /** ISO 8601 date string for when the transaction occurred */
  date: string;
  /** UUID of the associated category */
  categoryId?: string;
  /** UUID of the source account (for expenses and transfers) */
  fromAccountId?: string;
  /** UUID of the destination account (for income and transfers) */
  toAccountId?: string;
}

export interface UpdateTransactionDto {
  /** Updated transaction amount */
  amount?: number;
  /** Updated description */
  description?: string;
  /** Updated ISO 8601 date string */
  date?: string;
  /** Updated category UUID */
  categoryId?: string;
}

export interface TransactionQueryDto {
  /** Page number for pagination (1-based) */
  page?: number;
  /** Number of items per page */
  limit?: number;
  /** Filter by transaction type */
  type?: TransactionType;
  /** Filter by account UUID */
  accountId?: string;
  /** Filter transactions from this ISO 8601 date */
  startDate?: string;
  /** Filter transactions up to this ISO 8601 date */
  endDate?: string;
  /** Field to sort results by */
  sortBy?: 'date' | 'amount' | 'createdAt';
  /** Sort direction */
  sortOrder?: 'asc' | 'desc';
}
