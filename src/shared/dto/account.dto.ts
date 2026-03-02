import type { AccountType } from '../types/account';

export interface CreateAccountDto {
  /** Display name for the account */
  name: string;
  /** Type of account */
  type: AccountType;
  /** UUID of the parent account (for sub-accounts) */
  parentId?: string;
}

export interface UpdateAccountDto {
  /** Updated display name */
  name?: string;
}
