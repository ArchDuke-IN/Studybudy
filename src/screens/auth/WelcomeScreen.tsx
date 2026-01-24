import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { Button } from '../../components/common';
import { theme } from '../../theme';

export const WelcomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>⚔️ Quest Wellness</Text>
        <Text style={styles.subtitle}>
          Embark on your wellness journey. Complete quests, earn rewards, level up your health!
        </Text>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Begin Your Quest"
            onPress={() => navigation.navigate('SignUp')}
            size="large"
          />
          <Button
            title="Already a Hero? Sign In"
            onPress={() => navigation.navigate('SignIn')}
            variant="outline"
            size="large"
            style={styles.signInButton}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.fontSizes['4xl'],
    fontWeight: theme.typography.fontWeights.extrabold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.typography.fontSizes.lg,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing['3xl'],
    lineHeight: theme.typography.lineHeights.relaxed * theme.typography.fontSizes.lg,
  },
  buttonContainer: {
    width: '100%',
  },
  signInButton: {
    marginTop: theme.spacing.md,
  },
});
