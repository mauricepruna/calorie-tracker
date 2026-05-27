import { getDb } from './db';

export async function saveProfile(profile) {
  const db = await getDb();
  await db.runAsync('DELETE FROM profile');
  await db.runAsync(
    `INSERT INTO profile (id, name, age, weight, height, sex, activity_level, goal, tdee, daily_goal)
     VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      profile.name ?? '',
      profile.age,
      profile.weight,
      profile.height,
      profile.sex,
      profile.activityLevel,
      profile.goal,
      profile.tdee,
      profile.dailyGoal,
    ]
  );
}

export async function loadProfile() {
  const db = await getDb();
  const row = await db.getFirstAsync('SELECT * FROM profile WHERE id = 1');
  if (!row) return null;
  return {
    name: row.name,
    age: row.age,
    weight: row.weight,
    height: row.height,
    sex: row.sex,
    activityLevel: row.activity_level,
    goal: row.goal,
    tdee: row.tdee,
    dailyGoal: row.daily_goal,
  };
}
