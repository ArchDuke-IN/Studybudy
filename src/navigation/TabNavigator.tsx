import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { QuestBoardScreen } from '../screens/dashboard/QuestBoardScreen';
import { SleepTrackerScreen } from '../screens/sleep/SleepTrackerScreen';
import { WorkoutTrackerScreen } from '../screens/workout/WorkoutTrackerScreen';
import { ActivityLogScreen } from '../screens/activity/ActivityLogScreen';
import { RewardsScreen } from '../screens/rewards/RewardsScreen';
import { theme } from '../theme';

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: theme.colors.background.card,
          borderTopColor: theme.colors.background.secondary,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
        },
        tabBarActiveTintColor: theme.colors.accent.gold,
        tabBarInactiveTintColor: theme.colors.text.muted,
        tabBarLabelStyle: {
          fontSize: theme.typography.fontSizes.xs,
          fontWeight: theme.typography.fontWeights.semibold,
        },
        headerStyle: {
          backgroundColor: theme.colors.background.card,
          borderBottomColor: theme.colors.background.secondary,
          borderBottomWidth: 1,
        },
        headerTintColor: theme.colors.text.primary,
        headerTitleStyle: {
          fontWeight: theme.typography.fontWeights.bold,
        },
      }}
    >
      <Tab.Screen
        name="Quests"
        component={QuestBoardScreen}
        options={{
          tabBarLabel: 'Quest Board',
          tabBarIcon: ({ color, size }) => <TabIcon emoji="⚔️" size={size} />,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Sleep"
        component={SleepTrackerScreen}
        options={{
          tabBarLabel: 'Sleep',
          tabBarIcon: ({ color, size }) => <TabIcon emoji="🌙" size={size} />,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Workout"
        component={WorkoutTrackerScreen}
        options={{
          tabBarLabel: 'Workout',
          tabBarIcon: ({ color, size }) => <TabIcon emoji="💪" size={size} />,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Activity"
        component={ActivityLogScreen}
        options={{
          tabBarLabel: 'Activity',
          tabBarIcon: ({ color, size }) => <TabIcon emoji="📋" size={size} />,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Rewards"
        component={RewardsScreen}
        options={{
          tabBarLabel: 'Rewards',
          tabBarIcon: ({ color, size }) => <TabIcon emoji="🏆" size={size} />,
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

const TabIcon: React.FC<{ emoji: string; size: number }> = ({ emoji, size }) => {
  return <Text style={{ fontSize: size }}>{emoji}</Text>;
};
