/**
 * Centralized info messages for user-facing informational notifications
 * All info messages displayed to users should be defined here
 */

export const INFO_MESSAGES = {
  EDITOR: {
    EMPTY_LOADED: (itemName: string) => `Empty ${itemName} loaded`,
  },
  FILE_IMPORT: {
    HAS_PROBLEMS: "Imported with problems",
    PROBLEMS_FOUND: (source: string, count: number) =>
      `${source} has ${count} invalid or missing ${count === 1 ? "value" : "values"}. The affected fields are marked and must be fixed before export.`,
  },
} as const;
