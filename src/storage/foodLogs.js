import { getDb } from './db';

function todayDate() {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

export async function logFood({ name, calories, date }) {
  const db = await getDb();
  await db.runAsync(
    'INSERT INTO food_logs (date, name, calories) VALUES (?, ?, ?)',
    [date ?? todayDate(), name, calories]
  );
}

export async function getTodayLogs() {
  const db = await getDb();
  return db.getAllAsync(
    'SELECT * FROM food_logs WHERE date = ? ORDER BY created_at DESC',
    [todayDate()]
  );
}

export async function deleteLog(id) {
  const db = await getDb();
  await db.runAsync('DELETE FROM food_logs WHERE id = ?', [id]);
}

export async function getTodayTotal() {
  const db = await getDb();
  const row = await db.getFirstAsync(
    'SELECT SUM(calories) as total FROM food_logs WHERE date = ?',
    [todayDate()]
  );
  return row?.total ?? 0;
}
