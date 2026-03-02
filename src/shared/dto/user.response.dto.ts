import type { LocaleCode, PlanTier } from '../types/user';

export interface UserResponseDto {
  readonly id: string;
  readonly email: string;
  readonly fullName: string | null;
  readonly avatarUrl: string | null;
  readonly currency: string;
  readonly plan: PlanTier;
  readonly locale: LocaleCode;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
