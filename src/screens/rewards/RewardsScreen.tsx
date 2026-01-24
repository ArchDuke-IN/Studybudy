import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Button, Card } from '../../components/common';
import { theme } from '../../theme';
import { useAppSelector } from '../../store/hooks';

const MOCK_REWARDS = [
  {
    id: '1',
    title: 'Coffee Discount',
    description: '20% off at campus coffee shop',
    pointsCost: 500,
    icon: '☕',
  },
  {
    id: '2',
    title: 'Gym Pass',
    description: 'Free week at university gym',
    pointsCost: 1000,
    icon: '🏋️',
  },
  {
    id: '3',
    title: 'Wellness Badge',
    description: 'Exclusive achievement badge',
    pointsCost: 750,
    icon: '🏆',
  },
];

const MOCK_ACHIEVEMENTS = [
  {
    id: '1',
    title: 'Early Bird',
    description: 'Complete 7 morning quests',
    icon: '🌅',
    progress: 3,
    target: 7,
    unlocked: false,
  },
  {
    id: '2',
    title: 'Fitness Fanatic',
    description: 'Complete 20 workouts',
    icon: '💪',
    progress: 8,
    target: 20,
    unlocked: false,
  },
];

export const RewardsScreen = () => {
  const user = useAppSelector((state) => state.user.user);

  const handleRedeem = (reward: any) => {
    if (!user || user.points < reward.pointsCost) {
      Alert.alert('Insufficient Points', 'You need more quest points to redeem this reward!');
      return;
    }
    Alert.alert('Redeem Reward', `Would you like to redeem ${reward.title} for ${reward.pointsCost} points?`);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>🏆 Rewards Hub</Text>
        <Text style={styles.subtitle}>Redeem your hard-earned points</Text>

        <Card style={styles.pointsCard}>
          <Text style={styles.pointsLabel}>Your Quest Points</Text>
          <Text style={styles.pointsValue}>{user?.points || 0}</Text>
        </Card>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Rewards</Text>
          {MOCK_REWARDS.map((reward) => (
            <Card key={reward.id} style={styles.rewardCard}>
              <View style={styles.rewardHeader}>
                <Text style={styles.rewardIcon}>{reward.icon}</Text>
                <View style={styles.rewardInfo}>
                  <Text style={styles.rewardTitle}>{reward.title}</Text>
                  <Text style={styles.rewardDescription}>{reward.description}</Text>
                </View>
              </View>
              <View style={styles.rewardFooter}>
                <Text style={styles.rewardCost}>{reward.pointsCost} pts</Text>
                <Button
                  title="Redeem"
                  onPress={() => handleRedeem(reward)}
                  size="small"
                  disabled={!user || user.points < reward.pointsCost}
                />
              </View>
            </Card>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievement Badges</Text>
          {MOCK_ACHIEVEMENTS.map((achievement) => (
            <Card key={achievement.id} style={styles.achievementCard}>
              <View style={styles.achievementHeader}>
                <Text style={[styles.achievementIcon, !achievement.unlocked && styles.lockedIcon]}>
                  {achievement.icon}
                </Text>
                <View style={styles.achievementInfo}>
                  <Text style={styles.achievementTitle}>{achievement.title}</Text>
                  <Text style={styles.achievementDescription}>{achievement.description}</Text>
                  <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${(achievement.progress / achievement.target) * 100}%` },
                        ]}
                      />
                    </View>
                    <Text style={styles.progressText}>
                      {achievement.progress}/{achievement.target}
                    </Text>
                  </View>
                </View>
              </View>
            </Card>
          ))}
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
  pointsCard: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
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
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSizes.xl,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  rewardCard: {
    marginBottom: theme.spacing.md,
  },
  rewardHeader: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  rewardIcon: {
    fontSize: theme.typography.fontSizes['3xl'],
    marginRight: theme.spacing.md,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  rewardDescription: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.text.secondary,
  },
  rewardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rewardCost: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.accent.gold,
  },
  achievementCard: {
    marginBottom: theme.spacing.md,
  },
  achievementHeader: {
    flexDirection: 'row',
  },
  achievementIcon: {
    fontSize: theme.typography.fontSizes['3xl'],
    marginRight: theme.spacing.md,
  },
  lockedIcon: {
    opacity: 0.3,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  achievementDescription: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: theme.colors.background.secondary,
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: theme.spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent.gold,
  },
  progressText: {
    fontSize: theme.typography.fontSizes.xs,
    color: theme.colors.text.muted,
  },
});
