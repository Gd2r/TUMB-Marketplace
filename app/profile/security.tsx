import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';

export default function SecurityScreen() {
  const router = useRouter();
  const { sessionUser, removeUser, logout } = useAppStore();
  const user = sessionUser();

  const handleChangePassword = () => {
    Alert.alert("Password Reset", "A password reset link would be sent to your email in production.");
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "Are you absolutely sure? This action cannot be undone and will permanently delete all your listings and orders.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete My Account", 
          style: "destructive",
          onPress: () => {
             if (user) {
               removeUser(user.id);
               logout();
               router.replace('/');
             }
          }
        }
      ]
    );
  };

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Security & Privacy</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.settingsGroup}>
        <TouchableOpacity style={styles.actionRow} onPress={handleChangePassword}>
          <View style={styles.actionRowLeft}>
            <Ionicons name="key-outline" size={24} color={colors.textSecondary} />
            <Text style={styles.actionLabel}>Change Password</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={[styles.settingsGroup, { marginTop: spacing.xl }]}>
         <TouchableOpacity style={styles.actionRow} onPress={handleDeleteAccount}>
          <View style={styles.actionRowLeft}>
            <Ionicons name="trash-outline" size={24} color={colors.danger} />
            <Text style={[styles.actionLabel, { color: colors.danger }]}>Delete Account</Text>
          </View>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    marginBottom: spacing.xl,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.h2,
  },
  settingsGroup: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  actionRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actionLabel: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
});
