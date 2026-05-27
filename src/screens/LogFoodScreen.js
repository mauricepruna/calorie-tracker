import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { logFood } from '../storage/foodLogs';

const QUICK_PICKS = [
  { name: 'Coffee with milk', calories: 50 },
  { name: 'Banana', calories: 90 },
  { name: 'Chicken breast (150g)', calories: 248 },
  { name: 'White rice (1 cup)', calories: 206 },
  { name: 'Egg (1 large)', calories: 72 },
  { name: 'Avocado (half)', calories: 120 },
];

export default function LogFoodScreen({ onSaved, onCancel }) {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!name.trim()) {
      Alert.alert('Missing name', 'Please enter what you ate.');
      return;
    }
    const cal = parseInt(calories, 10);
    if (!calories || isNaN(cal) || cal <= 0) {
      Alert.alert('Invalid calories', 'Enter a valid number greater than 0.');
      return;
    }
    setSaving(true);
    await logFood({ name: name.trim(), calories: cal });
    setSaving(false);
    onSaved();
  }

  function applyQuickPick(item) {
    setName(item.name);
    setCalories(String(item.calories));
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Log food</Text>
          <TouchableOpacity onPress={onCancel}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>What did you eat?</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Grilled chicken"
          value={name}
          onChangeText={setName}
          autoFocus
        />

        <Text style={styles.label}>Calories (kcal)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 350"
          keyboardType="numeric"
          value={calories}
          onChangeText={setCalories}
        />

        <TouchableOpacity
          style={[styles.button, saving && styles.buttonDisabled]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.buttonText}>{saving ? 'Saving…' : 'Add to log +'}</Text>
        </TouchableOpacity>

        <Text style={styles.quickTitle}>Quick picks</Text>
        <View style={styles.quickGrid}>
          {QUICK_PICKS.map((item) => (
            <TouchableOpacity
              key={item.name}
              style={styles.quickChip}
              onPress={() => applyQuickPick(item)}
            >
              <Text style={styles.quickName}>{item.name}</Text>
              <Text style={styles.quickCal}>{item.calories} kcal</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  title: { fontSize: 24, fontWeight: '700', color: '#111' },
  cancel: { fontSize: 15, color: '#888' },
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
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  quickTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginTop: 32,
    marginBottom: 12,
  },
  quickGrid: { gap: 10 },
  quickChip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fafafa',
  },
  quickName: { fontSize: 14, color: '#333', flex: 1 },
  quickCal: { fontSize: 13, color: '#4F46E5', fontWeight: '600' },
});
