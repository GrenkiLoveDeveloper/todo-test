export const EnumTaskStatus = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
} as const;

export type EnumTaskStatus = (typeof EnumTaskStatus)[keyof typeof EnumTaskStatus];
