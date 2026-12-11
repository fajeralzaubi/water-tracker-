import type {UserHydrationRecord} from '../types';

const USERS_MAP_KEY = 'water_tracker_users_v1';
const ACTIVE_USER_ID_KEY = 'water_tracker_active_user_id_v1';

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createUserIdFromEmail(email: string): string {
  const normalized = email.trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return `usr_${hash.toString(36)}`;
}

function readUsersMap(): Record<string, UserHydrationRecord> {
  try {
    const raw = window.localStorage.getItem(USERS_MAP_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, UserHydrationRecord>;
  } catch {
    return {};
  }
}

function writeUsersMap(users: Record<string, UserHydrationRecord>): void {
  window.localStorage.setItem(USERS_MAP_KEY, JSON.stringify(users));
}

function ensureCurrentDateRecord(record: UserHydrationRecord): UserHydrationRecord {
  const today = getTodayDateString();
  if (record.record_date === today) {
    return record;
  }
  const rolledOver: UserHydrationRecord = {
    ...record,
    cups_count: 0,
    record_date: today,
  };
  const users = readUsersMap();
  users[record.user_id] = rolledOver;
  writeUsersMap(users);
  return rolledOver;
}

export function getActiveUser(): UserHydrationRecord | null {
  try {
    const activeId = window.localStorage.getItem(ACTIVE_USER_ID_KEY);
    if (!activeId) {
      return null;
    }
    const users = readUsersMap();
    const record = users[activeId];
    if (!record) {
      return null;
    }
    return ensureCurrentDateRecord(record);
  } catch {
    return null;
  }
}

export function signInLocalUser(name: string, email: string): UserHydrationRecord {
  const cleanName = name.trim().slice(0, 80);
  const cleanEmail = email.trim().toLowerCase().slice(0, 120);
  const userId = createUserIdFromEmail(cleanEmail);
  const today = getTodayDateString();

  const users = readUsersMap();
  const existing = users[userId];

  if (existing) {
    const updated: UserHydrationRecord = ensureCurrentDateRecord({
      ...existing,
      name: cleanName || existing.name,
      email: cleanEmail,
    });
    users[userId] = updated;
    writeUsersMap(users);
    window.localStorage.setItem(ACTIVE_USER_ID_KEY, userId);
    return updated;
  }

  const freshRecord: UserHydrationRecord = {
    user_id: userId,
    name: cleanName,
    email: cleanEmail,
    daily_goal: 8,
    cups_count: 0,
    record_date: today,
    cup_size_ml: 250,
  };

  users[userId] = freshRecord;
  writeUsersMap(users);
  window.localStorage.setItem(ACTIVE_USER_ID_KEY, userId);
  return freshRecord;
}

export function signOutLocalUser(): void {
  window.localStorage.removeItem(ACTIVE_USER_ID_KEY);
}

export function incrementUserCups(userId: string): UserHydrationRecord | null {
  const activeId = window.localStorage.getItem(ACTIVE_USER_ID_KEY);
  if (!activeId || activeId !== userId) {
    return null;
  }
  const users = readUsersMap();
  const existing = users[userId];
  if (!existing) {
    return null;
  }
  const current = ensureCurrentDateRecord(existing);
  const next: UserHydrationRecord = {
    ...current,
    cups_count: Math.min(current.cups_count + 1, 99),
    record_date: getTodayDateString(),
  };
  users[userId] = next;
  writeUsersMap(users);
  return next;
}

export function decrementUserCups(userId: string): UserHydrationRecord | null {
  const activeId = window.localStorage.getItem(ACTIVE_USER_ID_KEY);
  if (!activeId || activeId !== userId) {
    return null;
  }
  const users = readUsersMap();
  const existing = users[userId];
  if (!existing) {
    return null;
  }
  const current = ensureCurrentDateRecord(existing);
  const next: UserHydrationRecord = {
    ...current,
    cups_count: Math.max(0, current.cups_count - 1),
    record_date: getTodayDateString(),
  };
  users[userId] = next;
  writeUsersMap(users);
  return next;
}

export function resetUserDay(userId: string): UserHydrationRecord | null {
  const activeId = window.localStorage.getItem(ACTIVE_USER_ID_KEY);
  if (!activeId || activeId !== userId) {
    return null;
  }
  const users = readUsersMap();
  const existing = users[userId];
  if (!existing) {
    return null;
  }
  const next: UserHydrationRecord = {
    ...existing,
    cups_count: 0,
    record_date: getTodayDateString(),
  };
  users[userId] = next;
  writeUsersMap(users);
  return next;
}

export function updateUserSettings(
  userId: string,
  dailyGoal: number,
  cupSizeMl: number,
): UserHydrationRecord | null {
  const activeId = window.localStorage.getItem(ACTIVE_USER_ID_KEY);
  if (!activeId || activeId !== userId) {
    return null;
  }
  const users = readUsersMap();
  const existing = users[userId];
  if (!existing) {
    return null;
  }

  const safeGoal = Math.max(1, Math.min(30, Math.round(dailyGoal)));
  const safeCupSize = Math.max(50, Math.min(1000, Math.round(cupSizeMl)));

  const current = ensureCurrentDateRecord(existing);
  const next: UserHydrationRecord = {
    ...current,
    daily_goal: safeGoal,
    cup_size_ml: safeCupSize,
  };
  users[userId] = next;
  writeUsersMap(users);
  return next;
}
