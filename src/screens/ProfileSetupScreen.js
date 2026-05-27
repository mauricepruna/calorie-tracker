import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { ACTIVITY_LEVELS, GOALS, calculateGoalCalories, calculateTDEE } from '../utils/calories';
import { saveProfile } from '../storage/profile';

export default function ProfileSetupScreen({ onComplete }) {
  const [step, setStep] = useState(1); // 1: basics, 2: activity, 3: goal
  const [form, setForm] = useState({
    name: '',
    age: '',
    weight: '', // kg
    height: '', // cm
    sex: 'male',
    activityLevel: 'moderate',
    goal: 'maintain',
  });

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validateBasics() {
    const { age, weight, height } = form;
    if (!age || !weight || !height) {
      Alert.alert('Missing info', 'Please fill in all fields.');
      return false;
    }
    if (isNaN(age) || isNaN(weight) || isNaN(height)) {
      Alert.alert('Invalid input', 'Age, weight and height must be numbers.');
      return false;
    }
    return true;
  }

  async function handleFinish() {
    const profile = {
      ...form,
      age: Number(form.age),
      weight: Number(form.weight),
      height: Number(form.height),
      tdee: calculateTDEE(form),
      dailyGoal: calculateGoalCalories(form),
    };
    await saveProfile(profile);
    onComplete(profile);
  }

  // ─── Step 1: Basics ───────────────────────────────────────────────────────
  if (step === 1) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Let's set up your profile</Text>
        <Text style={styles.subtitle}>Step 1 of 3 — The basics</Text>

        <Text style={styles.label}>Your name (optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Maurice"
          value={form.name}
          onChangeText={(v) => update('name', v)}
        />

        <Text style={styles.label}>Age</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 30"
          keyboardType="numeric"
          value={form.age}
          onChangeText={(v) => update('age', v)}
        />

        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 75"
          keyboardType="numeric"
          value={form.weight}
          onChangeText={(v) => update('weight', v)}
        />

        <Text style={styles.label}>Height (cm)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 175"
          keyboardType="numeric"
          value={form.height}
          onChangeText={(v) => update('height', v)}
        />

        <Text style={styles.label}>Biological sex</Text>
        <View style={styles.row}>
          {['male', 'female'].map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, form.sex === s && styles.chipActive]}
              onPress={() => update('sex', s)}
            >
              <Text style={[styles.chipText, form.sex === s && styles.chipTextActive]}>
                {s === 'male' ? '♂ Male' : '♀ Female'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => validateBasics() && setStep(2)}
        >
          <Text style={styles.buttonText}>Continue →</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // ─── Step 2: Activity ─────────────────────────────────────────────────────
  if (step === 2) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>How active are you?</Text>
        <Text style={styles.subtitle}>Step 2 of 3 — Activity level</Text>

        {ACTIVITY_LEVELS.map((a) => (
          <TouchableOpacity
            key={a.value}
            style={[styles.option, form.activityLevel === a.value && styles.optionActive]}
            onPress={() => update('activityLevel', a.value)}
          >
            <Text style={[styles.optionText, form.activityLevel === a.value && styles.optionTextActive]}>
              {a.label}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.button} onPress={() => setStep(3)}>
          <Text style={styles.buttonText}>Continue →</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setStep(1)}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // ─── Step 3: Goal ─────────────────────────────────────────────────────────
  const tdee = calculateTDEE({ ...form, age: Number(form.age), weight: Number(form.weight), height: Number(form.height) });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>What's your goal?</Text>
      <Text style={styles.subtitle}>Step 3 of 3 — You can change this anytime</Text>

      <Text style={styles.tdeeInfo}>Your maintenance calories: {tdee} kcal/day</Text>

      {GOALS.map((g) => {
        const cal = tdee + g.delta;
        return (
          <TouchableOpacity
            key={g.value}
            style={[styles.option, form.goal === g.value && styles.optionActive]}
            onPress={() => update('goal', g.value)}
          >
            <Text style={[styles.optionText, form.goal === g.value && styles.optionTextActive]}>
              {g.label}
            </Text>
            <Text style={[styles.optionSub, form.goal === g.value && styles.optionTextActive]}>
              {cal} kcal/day
            </Text>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity style={styles.button} onPress={handleFinish}>
        <Text style={styles.buttonText}>Save & Start tracking 🎯</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setStep(2)}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#fff',
    paddingTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 4,
    color: '#111',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 28,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  chip: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  chipText: { color: '#444', fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  option: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
  },
  optionActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  optionText: { fontSize: 15, fontWeight: '600', color: '#333' },
  optionTextActive: { color: '#fff' },
  optionSub: { fontSize: 13, color: '#888', marginTop: 2 },
  tdeeInfo: {
    fontSize: 15,
    color: '#4F46E5',
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  back: {
    textAlign: 'center',
    color: '#888',
    marginTop: 16,
    fontSize: 14,
  },
});
