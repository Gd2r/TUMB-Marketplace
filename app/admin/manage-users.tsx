import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { Card } from '../../src/components/Card';
import { useAppStore, getFullName } from '../../src/store/useAppStore';
import { TAIBAH_COLLEGES } from '../../src/data/colleges';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BottomSheet, BottomSheetAction } from '../../src/components/BottomSheet';
import { PillTag } from '../../src/components/PillTag';

export default function ManageUsersScreen() {
  const router = useRouter();
  const { users, suspendUser, activateUser, removeUser } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const filteredUsers = users.filter(u => 
    getFullName(u).toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.id.includes(searchQuery)
  );

  const selectedUser = users.find(u => u.id === selectedUserId);

  const actions: BottomSheetAction[] = selectedUser ? [
    {
      id: 'view',
      label: 'View Profile',
      icon: 'person-outline',
      onPress: () => { Alert.alert('View Profile', 'Feature coming soon.') }
    },
    {
      id: 'update',
      label: 'Update Details',
      icon: 'create-outline',
      onPress: () => { Alert.alert('Update Details', 'Feature coming soon.') }
    },
    {
      id: 'suspend',
      label: selectedUser.status === 'active' ? 'Suspend User' : 'Activate User',
      icon: selectedUser.status === 'active' ? 'warning-outline' : 'checkmark-circle-outline',
      destructive: selectedUser.status === 'active',
      onPress: () => {
        if (selectedUser.status === 'active') suspendUser(selectedUser.id);
        else activateUser(selectedUser.id);
      }
    },
    {
      id: 'remove',
      label: 'Remove User',
      icon: 'trash-outline',
      destructive: true,
      onPress: () => removeUser(selectedUser.id)
    }
  ] : [];

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        <Text style={styles.headerTitle}>Manage Users</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or ID..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredUsers}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.cardRow}>
              <Image source={{ uri: item.avatarUri || `https://i.pravatar.cc/150?u=${item.id}` }} style={styles.avatar} />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{getFullName(item)}</Text>
                <Text style={styles.userCollege}>{TAIBAH_COLLEGES.find(c => c.id === item.collegeId)?.name || item.collegeId}</Text>
                <View style={styles.statusRow}>
                  <Text style={styles.userId}>ID: {item.id}</Text>
                  <PillTag 
                    label={item.status.toUpperCase()} 
                    color={item.status === 'active' ? colors.success : colors.danger} 
                  />
                  {item.isAdmin && <PillTag label="ADMIN" color={colors.primaryLight} />}
                </View>
              </View>
            </View>
            <View style={styles.divider} />
            <TouchableOpacity 
              style={styles.manageButton}
              onPress={() => setSelectedUserId(item.id)}
            >
              <Text style={styles.manageButtonText}>Manage</Text>
              <Ionicons name="chevron-down" size={16} color={colors.primaryLight} />
            </TouchableOpacity>
          </Card>
        )}
      />

      <BottomSheet
        visible={!!selectedUserId}
        onClose={() => setSelectedUserId(null)}
        title={selectedUser ? `Manage ${getFullName(selectedUser)}` : ''}
        actions={actions}
      />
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
    marginBottom: spacing.sm,
  },
  headerTitle: {
    ...typography.h2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceHighlight,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    height: 32,
  },
  list: {
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  card: {
    padding: spacing.md,
    backgroundColor: '#1E2532',
    borderColor: '#2E3A4E',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.surfaceHighlight,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...typography.h3,
    marginBottom: 2,
  },
  userCollege: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  userId: {
    ...typography.caption,
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: '#2E3A4E',
    marginVertical: spacing.md,
  },
  manageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  manageButtonText: {
    ...typography.body,
    color: colors.primaryLight,
    fontWeight: '600',
  },
});
