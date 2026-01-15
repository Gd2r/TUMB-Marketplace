import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, Alert } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { ActionRow } from '../../src/components/ActionRow';
import { useAppStore, getFullName } from '../../src/store/useAppStore';
import { colors } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useRouter } from 'expo-router';
import { TAIBAH_COLLEGES } from '../../src/data/colleges';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileTab() {
  const router = useRouter();
  const { sessionUser, logout } = useAppStore();
  
  const user = sessionUser();

  if (!user) {
    return (
      <Screen style={styles.container}>
        <Text style={styles.title}>Not logged in</Text>
      </Screen>
    );
  }

  const handleSignOut = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Sign Out", 
          style: "destructive",
          onPress: () => logout()
        }
      ]
    );
  };

  const getCollegeName = (cid: string) => {
    return TAIBAH_COLLEGES.find(c => c.id === cid)?.name || cid;
  };

  const initials = getFullName(user).split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <Screen style={styles.container} safeArea>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header Block */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            {user.avatarUri ? (
              <Image 
                source={{ uri: user.avatarUri }} 
                style={styles.avatar} 
              />
            ) : (
              <View style={[styles.avatar, styles.initialsAvatar]}>
                <Text style={styles.initialsText}>{initials}</Text>
              </View>
            )}
            {user.isAdmin && (
              <View style={styles.adminBadge}>
                <Ionicons name="shield-checkmark" size={14} color="#fff" />
              </View>
            )}
          </View>
          
          <Text style={styles.userName}>{getFullName(user)}</Text>
          
          <View style={styles.collegeRow}>
            <Ionicons name="school" size={16} color={colors.textSecondary} />
            <Text style={styles.userCollege}>{getCollegeName(user.collegeId)}</Text>
          </View>

          <View style={styles.idPill}>
            <Text style={styles.idPillText}>ID: 44****92</Text>
            {user.isAdmin && <Text style={styles.idPillAdmin}> • ADMIN</Text>}
          </View>
        </View>

        {/* Admin Controls */}
        {user.isAdmin && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>ADMINISTRATION</Text>
            <View style={styles.cardGroup}>
              <ActionRow 
                title="Admin Dashboard" 
                icon="shield-checkmark" 
                onPress={() => router.push('/admin/dashboard')} 
                rightText="Manage App"
              />
            </View>
          </View>
        )}

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ACCOUNT</Text>
          <View style={styles.cardGroup}>
            <ActionRow 
              title="Account Details" 
              icon="person-outline" 
              onPress={() => router.push('/profile/account-details')} 
            />
            <ActionRow 
              title="My Listings" 
              icon="list-outline" 
              onPress={() => router.push('/profile/my-listings')} 
            />
            <ActionRow 
              title="Order History" 
              icon="time-outline" 
              onPress={() => router.push('/profile/order-history')} 
            />
          </View>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PREFERENCES</Text>
          <View style={styles.cardGroup}>
            <ActionRow 
              title="Notifications" 
              icon="notifications-outline" 
              onPress={() => router.push('/profile/notifications')} 
            />
            <ActionRow 
              title="Security & Privacy" 
              icon="lock-closed-outline" 
              onPress={() => router.push('/profile/security')} 
            />
          </View>
        </View>

        {/* Help & Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SUPPORT</Text>
          <View style={styles.cardGroup}>
            <ActionRow 
              title="Help Center" 
              icon="help-circle-outline" 
              onPress={() => router.push('/profile/help')} 
            />
            <ActionRow 
              title="About TUMB" 
              icon="information-circle-outline" 
              onPress={() => router.push('/profile/about')} 
            />
          </View>
        </View>

        {/* Sign Out Button */}
        <View style={styles.signOutContainer}>
          <PrimaryButton 
            title="Sign Out" 
            onPress={handleSignOut} 
            style={styles.signOutButton}
          />
        </View>

      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
  },
  title: {
    ...typography.h1,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  profileHeader: {
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: spacing.xs,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: spacing.xs,
  },
  initialsAvatar: {
    backgroundColor: colors.surfaceHighlight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  initialsText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  userName: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  collegeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  userCollege: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  idPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: spacing.lg,
    paddingVertical: 8,
    borderRadius: 20,
  },
  idPillText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  idPillAdmin: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: 'bold',
  },
  adminBadge: {
    position: 'absolute',
    bottom: spacing.xs,
    right: 0,
    backgroundColor: colors.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.caption,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
    marginLeft: spacing.sm,
  },
  signOutContainer: {
    marginTop: spacing.md,
    marginBottom: spacing.xxl,
  },
  adminDashboardCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.4)', // subtle blue border
    marginBottom: spacing.xl,
    elevation: 3,
  },
  adminDashboardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  adminIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(37, 99, 235, 0.15)', // transparent primary background
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminDashboardTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: 4,
  },
  adminDashboardSub: {
    ...typography.caption,
    color: colors.primaryLight,
  },
  adminArrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceHighlight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardGroup: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xxl,
  },
  signOutButton: {
    borderColor: colors.danger,
    borderRadius: 24,
    marginBottom: spacing.xl,
    height: 56,
  },
});
