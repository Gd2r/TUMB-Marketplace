import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { Card } from '../../src/components/Card';
import { useAppStore, getFullName } from '../../src/store/useAppStore';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BottomSheet, BottomSheetAction } from '../../src/components/BottomSheet';
import { PillTag } from '../../src/components/PillTag';

export default function ManagePostsScreen() {
  const router = useRouter();
  const { listings, users, reports, deleteListing, resolveReport, restoreListing } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);

  const filteredListings = listings.filter(l => 
    l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.id.includes(searchQuery)
  );

  const selectedListing = listings.find(l => l.id === selectedListingId);
  
  // Find open reports for this listing
  const openReports = selectedListing ? reports.filter(r => r.listingId === selectedListing.id && r.status === 'OPEN') : [];

  const actions: BottomSheetAction[] = selectedListing ? [
    {
      id: 'view',
      label: 'View Post',
      icon: 'eye-outline',
      onPress: () => router.push(`/listings/${selectedListing.id}`)
    },
    {
      id: 'edit',
      label: 'Edit Listing',
      icon: 'create-outline',
      onPress: () => { Alert.alert('Edit Listing', 'Feature coming soon.') }
    },
    ...(openReports.length > 0 ? [{
      id: 'resolve',
      label: `Resolve Reports (${openReports.length})`,
      icon: 'checkmark-circle-outline' as const,
      onPress: () => {
        openReports.forEach(r => resolveReport(r.id));
      }
    }] : []),
    {
      id: 'delete',
      label: selectedListing.status === 'REMOVED' ? 'Restore Post' : 'Delete Post',
      icon: selectedListing.status === 'REMOVED' ? 'refresh-outline' : 'trash-outline',
      destructive: selectedListing.status !== 'REMOVED',
      onPress: () => {
        if (selectedListing.status === 'REMOVED') restoreListing(selectedListing.id);
        else deleteListing(selectedListing.id);
      }
    }
  ] : [];

  const getSellerName = (sellerId: string) => {
    const seller = users.find(u => u.id === sellerId);
    return seller ? getFullName(seller) : 'Unknown Seller';
  };

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        <Text style={styles.headerTitle}>Manage Posts</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by title or ID..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredListings}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const itemReports = reports.filter(r => r.listingId === item.id && r.status === 'OPEN');
          
          return (
            <Card style={styles.card}>
              <View style={styles.cardRow}>
                <Image source={{ uri: item.images?.[0] || 'https://via.placeholder.com/400' }} style={styles.imageThumb} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.itemPrice}>{item.price} SAR</Text>
                  <Text style={styles.sellerName}>by {getSellerName(item.sellerId)}</Text>
                  <View style={styles.statusRow}>
                    <Text style={styles.itemId}>ID: {item.id}</Text>
                    <PillTag 
                      label={item.status} 
                      color={item.status === 'ACTIVE' ? colors.success : item.status === 'REMOVED' ? colors.danger : colors.warning} 
                    />
                    {itemReports.length > 0 && (
                      <PillTag label={`${itemReports.length} REPORTS`} color={colors.danger} />
                    )}
                  </View>
                </View>
              </View>
              <View style={styles.divider} />
              <TouchableOpacity 
                style={styles.manageButton}
                onPress={() => setSelectedListingId(item.id)}
              >
                <Text style={styles.manageButtonText}>Moderate Post</Text>
                <Ionicons name="chevron-down" size={16} color={colors.primaryLight} />
              </TouchableOpacity>
            </Card>
          );
        }}
      />

      <BottomSheet
        visible={!!selectedListingId}
        onClose={() => setSelectedListingId(null)}
        title={selectedListing ? `Moderate Post` : ''}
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
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  imageThumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: colors.surfaceHighlight,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    ...typography.h3,
    marginBottom: 2,
  },
  itemPrice: {
    ...typography.body,
    color: colors.primaryLight,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  sellerName: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexWrap: 'wrap',
  },
  itemId: {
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
