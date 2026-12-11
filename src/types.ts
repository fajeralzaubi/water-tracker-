export interface UserHydrationRecord {
  user_id: string;
  name: string;
  email: string;
  daily_goal: number;
  cups_count: number;
  record_date: string;
  cup_size_ml: number;
}

export type ScreenView = 'dashboard' | 'settings';
