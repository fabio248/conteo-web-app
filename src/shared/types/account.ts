export enum AccountType {
  CHECKING = 'CHECKING',
  CASH = 'CASH',
  SAVINGS = 'SAVINGS',
}

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  userId: string;
  parentId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
