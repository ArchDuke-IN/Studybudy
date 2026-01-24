import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Button, Card } from '../../components/common';
import { theme } from '../../theme';

export const SleepTrackerScreen = () => {
  const [logs, setLogs] = useState<any[]>([]);

  const handleAddLog = () => {
    Alert.alert('Sleep Log', 'Sleep logging functionality will be implemented here');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>🌙 Sleep Tracker</Text>
        <Text style={styles.subtitle}>Track your rest and recovery</Text>

        <Card style={styles.statsCard}>
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Avg Sleep</Text>
              <Text style={styles.statValue}>7.5h</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Sleep Score</Text>
              <Text style={styles.statValue}>85</Text>
            </View>
          </View>
        </Card>

        <Button
          title="Log Sleep"
          onPress={handleAddLog}
          style={styles.button}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Logs</Text>
          {logs.length > 0 ? (
            logs.map((log, index) => (
              <Card key={index} style={styles.logCard}>
                <Text style={styles.logDate}>{log.date}</Text>
                <Text style={styles.logDetails}>{log.duration}h sleep</Text>
              </Card>
            ))
          ) : (
            <Card>
              <Text style={styles.emptyText}>
                No sleep logs yet. Start tracking your sleep to complete quests!
              </Text>
            </Card>
          )}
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
  },
  sectionTitle: {
    fontSize: theme.typography.fontSizes.xl,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  logCard: {
    marginBottom: theme.spacing.md,
  },
  logDate: {
    fontSize: theme.typography.fontSizes.base,
    fontWeight: theme.typography.fontWeights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  logDetails: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.text.secondary,
  },
  emptyText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.text.muted,
    textAlign: 'center',
  },
});
