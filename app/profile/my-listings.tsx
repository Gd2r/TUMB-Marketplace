import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { useAppStore } from '../../src/store/useAppStore';
import { Card } from '../../src/components/Card';
import { PillTag } from '../../src/components/PillTag';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function MyListingsScreen() {
  const router = useRouter();
  const { sessionUser, getListingsBySeller } = useAppStore();
  const user = sessionUser();
  const myListings = user ? getListingsBySeller(user.id) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return colors.success;
      case 'PENDING': return colors.warning;
      case 'SOLD': return colors.primaryLight;
      case 'REMOVED': return colors.danger;
      default: return colors.textSecondary;
    }
  };

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        <Text style={styles.headerTitle}>My Listings</Text>
        <View style={{ width: 24 }} />
      </View>

      {myListings.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="list-outline" size={64} color={colors.textSecondary} />
          <Text style={styles.emptyText}>You haven't posted any listings yet.</Text>
        </View>
      ) : (
        <FlatList
          data={myListings}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={() => router.push(`/listings/${item.id}`)}
            >
              <Card style={styles.card}>
                <Image 
                  source={{ uri: item.images?.[0] || `https://picsum.photos/seed/${item.id}/200` }} 
                  style={styles.thumbnail} 
                />
                <View style={styles.cardInfo}>
                  <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.price}>{item.price} {item.currency}</Text>
                  <View style={styles.statusRow}>
                    <PillTag label={item.status} color={getStatusColor(item.status)} />
                    <Text style={styles.date}>ID: {item.id}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </Card>
            </TouchableOpacity>
          )}
        />
      )}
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
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  listContent: {
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    gap: spacing.md,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  cardInfo: {
    flex: 1,
    gap: 4,
  },
  title: {
    ...typography.h3,
    color: colors.text,
  },
  price: {
    ...typography.body,
    fontWeight: '600',
    color: colors.primaryLight,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  date: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
