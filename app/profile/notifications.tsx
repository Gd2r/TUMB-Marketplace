import React from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { useAppStore } from '../../src/store/useAppStore';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function NotificationsScreen() {
  const router = useRouter();
  const { sessionUser, togglePreference } = useAppStore();
  const user = sessionUser();

  const isNotificationsEnabled = user?.preferences?.notifications ?? false;
  const isOrderUpdatesEnabled = user?.preferences?.orderUpdates ?? false;

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <Text style={styles.description}>
        Manage how you receive alerts from TUMB bot and the marketplace.
      </Text>

      <View style={styles.settingsGroup}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Push Notifications</Text>
            <Text style={styles.settingSub}>Receive alerts for new messages</Text>
          </View>
          <Switch
            trackColor={{ false: colors.surfaceHighlight, true: colors.primary }}
            thumbColor={'#fff'}
            onValueChange={(val) => togglePreference('notifications', val)}
            value={isNotificationsEnabled}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Order Updates</Text>
            <Text style={styles.settingSub}>Alerts when your orders are confirmed or cancelled</Text>
          </View>
          <Switch
            trackColor={{ false: colors.surfaceHighlight, true: colors.primary }}
            thumbColor={'#fff'}
            onValueChange={(val) => togglePreference('orderUpdates', val)}
            value={isOrderUpdatesEnabled}
          />
        </View>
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
    marginBottom: spacing.md,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.h2,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  settingsGroup: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  settingInfo: {
    flex: 1,
    paddingRight: spacing.md,
  },
  settingTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: 4,
  },
  settingSub: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.md,
  },
});
