import type { CategoryResponseDto } from './category.response.dto';
import type { PaginationMetaDto } from './pagination.response.dto';

export interface ExpenseResponseDto {
  readonly id: string;
  readonly amount: number;
  readonly description: string;
  readonly date: Date;
  readonly categoryId: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly category: CategoryResponseDto;
}

export interface PaginatedExpenseResponseDto {
  readonly data: ExpenseResponseDto[];
  readonly meta: PaginationMetaDto;
}

export interface CategorySummaryItemDto {
  readonly categoryId: string;
  readonly categoryName: string;
  readonly total: number;
  readonly count: number;
  readonly percentage: number;
}

export interface SummaryPeriodDto {
  readonly start: Date;
  readonly end: Date;
}

export interface ExpenseSummaryResponseDto {
  readonly totalAmount: number;
  readonly expenseCount: number;
  readonly byCategory: CategorySummaryItemDto[];
  readonly period: SummaryPeriodDto;
}
