import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Button, Input } from '../../components/common';
import { theme } from '../../theme';
import { signUp } from '../../services/authService';
import { useAppDispatch } from '../../store/hooks';
import { setUser } from '../../store/slices/userSlice';

export const SignUpScreen = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [university, setUniversity] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!email || !password || !displayName) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const user = await signUp(email, password, displayName, university);
      dispatch(setUser(user));
    } catch (error: any) {
      Alert.alert('Sign Up Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Create Your Hero</Text>
      <Text style={styles.subtitle}>Begin your wellness adventure</Text>

      <Input
        label="Hero Name *"
        placeholder="Enter your name"
        value={displayName}
        onChangeText={setDisplayName}
        autoCapitalize="words"
      />

      <Input
        label="Email *"
        placeholder="your.email@example.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        label="Password *"
        placeholder="Choose a strong password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Input
        label="University (Optional)"
        placeholder="Your university name"
        value={university}
        onChangeText={setUniversity}
        autoCapitalize="words"
      />

      <Button
        title="Create Account"
        onPress={handleSignUp}
        loading={loading}
        style={styles.button}
      />

      <Button
        title="Already have an account? Sign In"
        onPress={() => navigation.navigate('SignIn')}
        variant="outline"
        style={styles.button}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  content: {
    padding: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.fontSizes['3xl'],
    fontWeight: theme.typography.fontWeights.extrabold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.fontSizes.lg,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xl,
  },
  button: {
    marginTop: theme.spacing.md,
  },
});
