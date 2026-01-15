import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { ActionRow } from '../../src/components/ActionRow';
import { Card } from '../../src/components/Card';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../../src/store/useAppStore';

export default function AdminDashboard() {
  const router = useRouter();
  const { users, listings, reports } = useAppStore();

  const activeListingsCount = listings.filter(l => l.status === 'ACTIVE').length;
  const reportsOpenCount = reports.filter(r => r.status === 'OPEN').length;

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        <View style={styles.headerTitles}>
          <Text style={styles.title}>Admin Dashboard</Text>
          <Text style={styles.subtitle}>TUMB Moderation</Text>
        </View>
        <Text style={styles.doneText} onPress={() => router.replace('/(tabs)/profile')}>Done</Text>
      </View>

      <Text style={styles.sectionTitle}>MONITORING SYSTEM</Text>
      <View style={styles.grid}>
        <Card style={styles.gridCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="server" size={24} color={colors.success} />
            <View style={[styles.dot, { backgroundColor: colors.success }]} />
          </View>
          <Text style={styles.cardLabel}>SERVER STATUS</Text>
          <Text style={styles.cardValue}>Healthy</Text>
          <Text style={styles.cardSubValue}>Uptime: 99.9%</Text>
        </Card>
        <Card style={styles.gridCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="layers" size={24} color={colors.primaryLight} />
            <View style={[styles.dot, { backgroundColor: colors.primaryLight }]} />
          </View>
          <Text style={styles.cardLabel}>DB CONNECTION</Text>
          <Text style={styles.cardValue}>Connected</Text>
          <Text style={styles.cardSubValue}>Latency: 12ms</Text>
        </Card>
      </View>
      
      <Text style={styles.sectionTitle}>MANAGEMENT</Text>
      <View style={styles.cardGroup}>
        <ActionRow 
          title="Manage Users" 
          rightText={`${users.length} users`}
          icon="people" 
          onPress={() => router.push('/admin/manage-users')} 
        />
        <ActionRow 
          title="Manage Posts" 
          rightText={`${activeListingsCount} active • ${reportsOpenCount} reports`}
          icon="document-text" 
          onPress={() => router.push('/admin/manage-posts')} 
        />
      </View>

      <View style={styles.footer}>
        <Ionicons name="shield-checkmark" size={32} color={colors.textSecondary} />
        <Text style={styles.footerText}>System Secure</Text>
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
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: spacing.lg,
  },
  headerTitles: {
    alignItems: 'center',
  },
  title: {
    ...typography.h2,
  },
  subtitle: {
    ...typography.caption,
  },
  doneText: {
    ...typography.body,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  sectionTitle: {
    ...typography.caption,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
    marginLeft: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  gridCard: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.surfaceHighlight, // slightly lighter for these cards
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  cardLabel: {
    ...typography.caption,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  cardValue: {
    ...typography.h2,
    marginBottom: spacing.xs,
  },
  cardSubValue: {
    ...typography.caption,
  },
  cardGroup: {
    backgroundColor: colors.surfaceHighlight,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.xxl,
    gap: spacing.sm,
  },
  footerText: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
