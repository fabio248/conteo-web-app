export interface CreateCategoryDto {
  /** Display name for the category */
  name: string;
  /** Icon identifier for the category */
  icon: string;
  /** Hex color code for the category */
  color: string;
}

export interface UpdateCategoryDto {
  /** Updated display name */
  name?: string;
  /** Updated icon identifier */
  icon?: string;
  /** Updated hex color code */
  color?: string;
}
