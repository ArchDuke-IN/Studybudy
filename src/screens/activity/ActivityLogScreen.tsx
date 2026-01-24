import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Button, Card } from '../../components/common';
import { theme } from '../../theme';

export const ActivityLogScreen = () => {
  const [activities, setActivities] = useState<any[]>([]);

  const handleAddActivity = () => {
    Alert.alert('Activity Log', 'Activity logging functionality will be implemented here');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>📋 Activity Log</Text>
        <Text style={styles.subtitle}>Track your daily health activities</Text>

        <Card style={styles.quickActionsCard}>
          <Text style={styles.cardTitle}>Quick Log</Text>
          <View style={styles.quickActions}>
            <Button
              title="Water 💧"
              onPress={() => Alert.alert('Logged', 'Water intake logged!')}
              size="small"
              variant="secondary"
              style={styles.quickButton}
            />
            <Button
              title="Meal 🍽️"
              onPress={() => Alert.alert('Logged', 'Meal logged!')}
              size="small"
              variant="secondary"
              style={styles.quickButton}
            />
            <Button
              title="Walk 🚶"
              onPress={() => Alert.alert('Logged', 'Walk logged!')}
              size="small"
              variant="secondary"
              style={styles.quickButton}
            />
          </View>
        </Card>

        <Button
          title="Log Custom Activity"
          onPress={handleAddActivity}
          style={styles.button}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Activities</Text>
          {activities.length > 0 ? (
            activities.map((activity, index) => (
              <Card key={index} style={styles.activityCard}>
                <View style={styles.activityHeader}>
                  <Text style={styles.activityType}>{activity.type}</Text>
                  <View style={styles.xpBadge}>
                    <Text style={styles.xpText}>+{activity.xp} XP</Text>
                  </View>
                </View>
                <Text style={styles.activityDescription}>{activity.description}</Text>
              </Card>
            ))
          ) : (
            <Card>
              <Text style={styles.emptyText}>
                No activities logged today. Start logging to earn points and XP!
              </Text>
            </Card>
          )}
        </View>

        <Card style={styles.streakCard}>
          <Text style={styles.streakTitle}>🔥 Daily Streak</Text>
          <Text style={styles.streakValue}>0 Days</Text>
          <Text style={styles.streakSubtext}>Keep logging daily to build your streak!</Text>
        </Card>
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
  quickActionsCard: {
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickButton: {
    flex: 1,
    marginHorizontal: theme.spacing.xs,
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
  activityCard: {
    marginBottom: theme.spacing.md,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  activityType: {
    fontSize: theme.typography.fontSizes.base,
    fontWeight: theme.typography.fontWeights.semibold,
    color: theme.colors.text.primary,
  },
  xpBadge: {
    backgroundColor: theme.colors.accent.gold,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: 8,
  },
  xpText: {
    fontSize: theme.typography.fontSizes.xs,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.background.primary,
  },
  activityDescription: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.text.secondary,
  },
  emptyText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.text.muted,
    textAlign: 'center',
  },
  streakCard: {
    marginTop: theme.spacing.lg,
    alignItems: 'center',
  },
  streakTitle: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  streakValue: {
    fontSize: theme.typography.fontSizes['3xl'],
    fontWeight: theme.typography.fontWeights.extrabold,
    color: theme.colors.accent.magic,
    marginBottom: theme.spacing.xs,
  },
  streakSubtext: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.text.secondary,
  },
});
