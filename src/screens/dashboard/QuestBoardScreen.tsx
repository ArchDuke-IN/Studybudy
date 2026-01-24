import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { QuestCard, LevelDisplay } from '../../components/quest';
import { theme } from '../../theme';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setQuests } from '../../store/slices/questSlice';
import { Quest } from '../../types';

const MOCK_QUESTS: Quest[] = [
  {
    id: '1',
    title: 'Morning Warrior',
    description: 'Log 7 hours of sleep for 3 consecutive nights',
    type: 'daily',
    xpReward: 100,
    pointsReward: 50,
    status: 'active',
    progress: 1,
    target: 3,
    category: 'sleep',
  },
  {
    id: '2',
    title: 'Fitness Champion',
    description: 'Complete 5 workouts this week',
    type: 'weekly',
    xpReward: 500,
    pointsReward: 250,
    status: 'active',
    progress: 2,
    target: 5,
    category: 'workout',
  },
  {
    id: '3',
    title: 'Wellness Master',
    description: 'Log activities for 30 consecutive days',
    type: 'challenge',
    xpReward: 2000,
    pointsReward: 1000,
    status: 'active',
    progress: 15,
    target: 30,
    category: 'activity',
  },
];

export const QuestBoardScreen = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const quests = useAppSelector((state) => state.quest.activeQuests);
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    dispatch(setQuests(MOCK_QUESTS));
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      dispatch(setQuests(MOCK_QUESTS));
      setRefreshing(false);
    }, 1000);
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={styles.title}>Quest Board</Text>
        <Text style={styles.subtitle}>Your active missions await, hero!</Text>

        {user && (
          <LevelDisplay
            level={user.level}
            xp={user.xp}
            xpToNextLevel={user.level * 1000}
          />
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Quests</Text>
          {quests.length > 0 ? (
            quests.map((quest) => <QuestCard key={quest.id} quest={quest} />)
          ) : (
            <Text style={styles.emptyText}>No active quests. Check back soon!</Text>
          )}
        </View>

        <View style={styles.pointsCard}>
          <Text style={styles.pointsLabel}>Quest Points</Text>
          <Text style={styles.pointsValue}>{user?.points || 0}</Text>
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
  section: {
    marginTop: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSizes.xl,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  emptyText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.text.muted,
    textAlign: 'center',
    padding: theme.spacing.xl,
  },
  pointsCard: {
    backgroundColor: theme.colors.background.card,
    borderRadius: 16,
    padding: theme.spacing.lg,
    alignItems: 'center',
    marginTop: theme.spacing.lg,
  },
  pointsLabel: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
  },
  pointsValue: {
    fontSize: theme.typography.fontSizes['4xl'],
    fontWeight: theme.typography.fontWeights.extrabold,
    color: theme.colors.accent.gold,
  },
});
