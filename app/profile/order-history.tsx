import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { useAppStore, getFullName } from '../../src/store/useAppStore';
import { Card } from '../../src/components/Card';
import { PillTag } from '../../src/components/PillTag';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function OrderHistoryScreen() {
  const router = useRouter();
  const { sessionUser, getOrdersByBuyer, listings, users } = useAppStore();
  const user = sessionUser();
  const myOrders = user ? getOrdersByBuyer(user.id) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CONFIRMED': return colors.success;
      case 'PENDING': return colors.warning;
      case 'CANCELLED': return colors.danger;
      default: return colors.textSecondary;
    }
  };

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        <Text style={styles.headerTitle}>Order History</Text>
        <View style={{ width: 24 }} />
      </View>

      {myOrders.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="cart-outline" size={64} color={colors.textSecondary} />
          <Text style={styles.emptyText}>You haven't purchased anything yet.</Text>
        </View>
      ) : (
        <FlatList
          data={myOrders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const listing = listings.find(l => l.id === item.listingId);
            const seller = listing ? users.find(u => u.id === listing.sellerId) : null;

            return (
              <TouchableOpacity 
                activeOpacity={0.8}
                onPress={() => listing && router.push(`/listings/${listing.id}`)}
              >
                <Card style={styles.card}>
                  <View style={styles.orderHeader}>
                    <Text style={styles.orderId}>Order {item.id}</Text>
                    <PillTag label={item.status} color={getStatusColor(item.status)} />
                  </View>
                  <View style={styles.divider} />
                  
                  {listing ? (
                    <View style={styles.listingDetails}>
                      <Image 
                        source={{ uri: listing.images?.[0] || `https://picsum.photos/seed/${listing.id}/200` }} 
                        style={styles.thumbnail} 
                      />
                      <View style={styles.cardInfo}>
                        <Text style={styles.title} numberOfLines={1}>{listing.title}</Text>
                        <Text style={styles.price}>{listing.price} {listing.currency}</Text>
                        <Text style={styles.seller}>Seller: {seller ? getFullName(seller) : 'Unknown'}</Text>
                      </View>
                    </View>
                  ) : (
                    <Text style={styles.deletedText}>Listing no longer available</Text>
                  )}
                  
                  <View style={styles.dateRow}>
                    <Text style={styles.date}>Ordered on {new Date(item.createdAt).toLocaleDateString()}</Text>
                  </View>
                </Card>
              </TouchableOpacity>
            );
          }}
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
    padding: spacing.md,
    gap: spacing.sm,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    ...typography.h3,
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  listingDetails: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  price: {
    ...typography.body,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  seller: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  deletedText: {
    ...typography.body,
    color: colors.danger,
    fontStyle: 'italic',
  },
  dateRow: {
    marginTop: spacing.xs,
    alignItems: 'flex-end',
  },
  date: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
