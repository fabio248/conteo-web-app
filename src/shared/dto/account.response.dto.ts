import type { AccountType } from '../types/account';

export interface AccountSummaryResponseDto {
  readonly id: string;
  readonly name: string;
  readonly type: AccountType;
  readonly balance: number;
}

export interface AccountResponseDto {
  readonly id: string;
  readonly name: string;
  readonly type: AccountType;
  readonly balance: number;
  readonly parentId: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly children: AccountResponseDto[];
}
