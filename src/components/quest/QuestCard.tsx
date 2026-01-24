import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '../common/Card';
import { theme } from '../../theme';
import { Quest } from '../../types';

interface QuestCardProps {
  quest: Quest;
}

export const QuestCard: React.FC<QuestCardProps> = ({ quest }) => {
  const progressPercentage = (quest.progress / quest.target) * 100;

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{quest.title}</Text>
        <View style={[styles.badge, styles[`${quest.type}Badge`]]}>
          <Text style={styles.badgeText}>{quest.type.toUpperCase()}</Text>
        </View>
      </View>
      <Text style={styles.description}>{quest.description}</Text>
      
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {quest.progress} / {quest.target}
        </Text>
      </View>

      <View style={styles.rewards}>
        <View style={styles.rewardItem}>
          <Text style={styles.rewardLabel}>XP</Text>
          <Text style={styles.rewardValue}>{quest.xpReward}</Text>
        </View>
        <View style={styles.rewardItem}>
          <Text style={styles.rewardLabel}>Points</Text>
          <Text style={styles.rewardValue}>{quest.pointsReward}</Text>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    flex: 1,
  },
  badge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: 8,
  },
  dailyBadge: {
    backgroundColor: theme.colors.accent.magic,
  },
  weeklyBadge: {
    backgroundColor: theme.colors.accent.mystic,
  },
  challengeBadge: {
    backgroundColor: theme.colors.secondary.main,
  },
  badgeText: {
    fontSize: theme.typography.fontSizes.xs,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
  },
  description: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.md,
  },
  progressContainer: {
    marginBottom: theme.spacing.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: theme.colors.background.secondary,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: theme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent.gold,
  },
  progressText: {
    fontSize: theme.typography.fontSizes.xs,
    color: theme.colors.text.muted,
    textAlign: 'right',
  },
  rewards: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  rewardItem: {
    alignItems: 'center',
  },
  rewardLabel: {
    fontSize: theme.typography.fontSizes.xs,
    color: theme.colors.text.muted,
  },
  rewardValue: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.accent.gold,
  },
});
