import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { getTodayLogs, getTodayTotal, deleteLog } from '../storage/foodLogs';

export default function HomeScreen({ profile, onEditGoal, onLogFood }) {
  const [logs, setLogs] = useState([]);
  const [consumed, setConsumed] = useState(0);

  const refresh = useCallback(async () => {
    const [entries, total] = await Promise.all([getTodayLogs(), getTodayTotal()]);
    setLogs(entries);
    setConsumed(total);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Expose refresh so App.js can call it after logging food
  HomeScreen.refresh = refresh;

  const remaining = profile.dailyGoal - consumed;
  const percent = Math.min(100, Math.round((consumed / profile.dailyGoal) * 100));
  const isOver = remaining < 0;

  async function handleDelete(id) {
    Alert.alert('Remove entry', 'Remove this food from today\'s log?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await deleteLog(id);
          refresh();
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.greeting}>
        Hey{profile.name ? `, ${profile.name}` : ''}! 👋
      </Text>
      <Text style={styles.date}>{new Date().toDateString()}</Text>

      {/* Goal card */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Daily goal</Text>
        <Text style={styles.cardCalories}>{profile.dailyGoal} kcal</Text>
        <Text style={styles.cardSub}>
          {profile.goal === 'lose'
            ? '🔥 Losing weight'
            : profile.goal === 'gain'
            ? '💪 Gaining weight'
            : '⚖️ Maintaining'}
        </Text>
      </View>

      {/* Progress */}
      <View style={styles.progressCard}>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Consumed today</Text>
          <Text style={styles.progressValue}>
            {consumed} / {profile.dailyGoal} kcal
          </Text>
        </View>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${percent}%` },
              isOver && styles.progressFillOver,
            ]}
          />
        </View>
        <Text style={[styles.progressSub, isOver && styles.progressSubOver]}>
          {isOver
            ? `⚠️ ${Math.abs(remaining)} kcal over goal`
            : `${remaining} kcal remaining`}
        </Text>
      </View>

      {/* Log food button */}
      <TouchableOpacity style={styles.addButton} onPress={onLogFood}>
        <Text style={styles.addButtonText}>+ Log food</Text>
      </TouchableOpacity>

      {/* Today's entries */}
      {logs.length > 0 && (
        <>
          <Text style={styles.logTitle}>Today's entries</Text>
          <FlatList
            data={logs}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.logItem}>
                <View style={styles.logInfo}>
                  <Text style={styles.logName}>{item.name}</Text>
                  <Text style={styles.logCal}>{item.calories} kcal</Text>
                </View>
                <TouchableOpacity onPress={() => handleDelete(item.id)}>
                  <Text style={styles.logDelete}>✕</Text>
                </TouchableOpacity>
              </View>
            )}
            scrollEnabled={false}
          />
        </>
      )}

      <TouchableOpacity onPress={onEditGoal} style={styles.editGoal}>
        <Text style={styles.editGoalText}>Change goal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    paddingTop: 60,
  },
  greeting: { fontSize: 24, fontWeight: '700', color: '#111' },
  date: { fontSize: 14, color: '#888', marginBottom: 20 },
  card: {
    backgroundColor: '#4F46E5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  cardCalories: { color: '#fff', fontSize: 36, fontWeight: '800', marginVertical: 4 },
  cardSub: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  progressCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 20,
    marginBottom: 16,
  },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressLabel: { fontSize: 14, fontWeight: '600', color: '#444' },
  progressValue: { fontSize: 14, color: '#888' },
  progressBar: {
    height: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: { height: '100%', backgroundColor: '#4F46E5', borderRadius: 5 },
  progressFillOver: { backgroundColor: '#EF4444' },
  progressSub: { fontSize: 13, color: '#888', textAlign: 'right' },
  progressSubOver: { color: '#EF4444', fontWeight: '600' },
  addButton: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  logTitle: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 10 },
  logItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
  },
  logInfo: { flex: 1 },
  logName: { fontSize: 14, color: '#333' },
  logCal: { fontSize: 13, color: '#888', marginTop: 2 },
  logDelete: { fontSize: 16, color: '#ccc', paddingHorizontal: 8 },
  editGoal: { alignItems: 'center', marginTop: 20 },
  editGoalText: { color: '#4F46E5', fontSize: 14, fontWeight: '600' },
});
