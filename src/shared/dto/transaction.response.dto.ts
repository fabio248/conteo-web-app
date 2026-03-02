import type { TransactionType } from '../types/transaction';
import type { CategoryResponseDto } from './category.response.dto';
import type { AccountSummaryResponseDto } from './account.response.dto';
import type { PaginationMetaDto } from './pagination.response.dto';

export interface TransactionResponseDto {
  readonly id: string;
  readonly type: TransactionType;
  readonly amount: number;
  readonly description: string;
  readonly date: Date;
  readonly categoryId: string | null;
  readonly fromAccountId: string | null;
  readonly toAccountId: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly category: CategoryResponseDto | null;
  readonly fromAccount: AccountSummaryResponseDto | null;
  readonly toAccount: AccountSummaryResponseDto | null;
}

export interface PaginatedTransactionResponseDto {
  readonly data: TransactionResponseDto[];
  readonly meta: PaginationMetaDto;
}
