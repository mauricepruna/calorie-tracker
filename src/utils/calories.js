/**
 * Mifflin-St Jeor BMR formula
 * weight in kg, height in cm, age in years
 */
export function calculateBMR({ weight, height, age, sex }) {
  if (sex === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

export const ACTIVITY_LEVELS = [
  { label: 'Sedentary (little or no exercise)', value: 'sedentary', multiplier: 1.2 },
  { label: 'Lightly active (1–3 days/week)', value: 'light', multiplier: 1.375 },
  { label: 'Moderately active (3–5 days/week)', value: 'moderate', multiplier: 1.55 },
  { label: 'Very active (6–7 days/week)', value: 'very', multiplier: 1.725 },
  { label: 'Super active (physical job or 2x/day)', value: 'super', multiplier: 1.9 },
];

export const GOALS = [
  { label: '🔥 Lose weight', value: 'lose', delta: -500 },
  { label: '⚖️ Maintain weight', value: 'maintain', delta: 0 },
  { label: '💪 Gain weight', value: 'gain', delta: 500 },
];

export function calculateTDEE({ weight, height, age, sex, activityLevel }) {
  const bmr = calculateBMR({ weight, height, age, sex });
  const activity = ACTIVITY_LEVELS.find((a) => a.value === activityLevel);
  return Math.round(bmr * (activity?.multiplier ?? 1.2));
}

export function calculateGoalCalories({ weight, height, age, sex, activityLevel, goal }) {
  const tdee = calculateTDEE({ weight, height, age, sex, activityLevel });
  const goalObj = GOALS.find((g) => g.value === goal);
  return tdee + (goalObj?.delta ?? 0);
}
