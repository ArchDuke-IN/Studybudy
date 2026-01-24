import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Button, Card } from '../../components/common';
import { theme } from '../../theme';

export const WorkoutTrackerScreen = () => {
  const [workouts, setWorkouts] = useState<any[]>([]);

  const handleAddWorkout = () => {
    Alert.alert('Workout Log', 'Workout logging functionality will be implemented here');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>💪 Workout Tracker</Text>
        <Text style={styles.subtitle}>Build your strength, earn rewards</Text>

        <Card style={styles.statsCard}>
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>This Week</Text>
              <Text style={styles.statValue}>3</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Time</Text>
              <Text style={styles.statValue}>2.5h</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Calories</Text>
              <Text style={styles.statValue}>850</Text>
            </View>
          </View>
        </Card>

        <Button
          title="Log Workout"
          onPress={handleAddWorkout}
          style={styles.button}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Workouts</Text>
          {workouts.length > 0 ? (
            workouts.map((workout, index) => (
              <Card key={index} style={styles.workoutCard}>
                <Text style={styles.workoutType}>{workout.type}</Text>
                <Text style={styles.workoutDetails}>
                  {workout.duration}min • {workout.intensity} intensity
                </Text>
              </Card>
            ))
          ) : (
            <Card>
              <Text style={styles.emptyText}>
                No workouts logged yet. Start tracking to complete fitness quests!
              </Text>
            </Card>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Exercise Library</Text>
          <Card>
            <Text style={styles.libraryText}>
              Browse exercises and create custom workouts (Coming soon)
            </Text>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  content: {
    padding: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.fontSizes['3xl'],
    fontWeight: theme.typography.fontWeights.extrabold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.lg,
  },
  statsCard: {
    marginBottom: theme.spacing.lg,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.text.muted,
    marginBottom: theme.spacing.xs,
  },
  statValue: {
    fontSize: theme.typography.fontSizes['2xl'],
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
  },
  button: {
    marginBottom: theme.spacing.lg,
  },
  section: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSizes.xl,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  workoutCard: {
    marginBottom: theme.spacing.md,
  },
  workoutType: {
    fontSize: theme.typography.fontSizes.base,
    fontWeight: theme.typography.fontWeights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  workoutDetails: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.text.secondary,
  },
  emptyText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.text.muted,
    textAlign: 'center',
  },
  libraryText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
});
