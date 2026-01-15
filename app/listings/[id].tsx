import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, FlatList, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '../../src/components/Screen';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { SecondaryButton } from '../../src/components/SecondaryButton';
import { useAppStore } from '../../src/store/useAppStore';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { PillTag } from '../../src/components/PillTag';
import { BottomSheet, BottomSheetAction } from '../../src/components/BottomSheet';

export default function ListingDetailScreen() {
  const { id } = useLocalSearchParams();
  const { listings, isAdmin, updateListing, reports } = useAppStore();
  const [showStatusModal, setShowStatusModal] = useState(false);
  
  const listing = listings.find(l => l.id === id);

  if (!listing) {
    return (
      <Screen style={styles.container}>
        <Text style={styles.title}>Listing not found</Text>
      </Screen>
    );
  }

  const isUserAdmin = isAdmin();
  const listingReports = isUserAdmin ? reports.filter(r => r.listingId === listing.id) : [];

  const statusActions: BottomSheetAction[] = [
    {
      id: 'active',
      label: 'Set status to ACTIVE',
      icon: 'checkmark-circle-outline',
      onPress: () => updateListing(listing.id, { status: 'ACTIVE' })
    },
    {
      id: 'pending',
      label: 'Set status to PENDING',
      icon: 'time-outline',
      onPress: () => updateListing(listing.id, { status: 'PENDING' })
    },
    {
      id: 'sold',
      label: 'Set status to SOLD',
      icon: 'cash-outline',
      onPress: () => updateListing(listing.id, { status: 'SOLD' })
    },
    {
      id: 'removed',
      label: 'Set status to REMOVED',
      icon: 'close-circle-outline',
      destructive: true,
      onPress: () => updateListing(listing.id, { status: 'REMOVED' })
    }
  ];

  return (
    <Screen style={styles.container}>
      <Image source={{ uri: listing.images?.[0] || 'https://via.placeholder.com/400' }} style={styles.image} />
      <View style={styles.details}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{listing.title}</Text>
          <PillTag 
            label={listing.status} 
            color={listing.status === 'ACTIVE' ? colors.success : listing.status === 'REMOVED' ? colors.danger : colors.warning} 
          />
        </View>
        <Text style={styles.price}>${listing.price}</Text>

        {isUserAdmin && (
          <View style={styles.adminSection}>
            <Text style={styles.adminTitle}>Admin Controls</Text>
            <SecondaryButton 
              title="Change Post Status" 
              onPress={() => setShowStatusModal(true)} 
              style={styles.actionButton}
            />
            
            {listingReports.length > 0 && (
              <View style={styles.reportsSection}>
                <Text style={styles.reportsHeader}>Reports for this Post ({listingReports.length})</Text>
                {listingReports.map(report => (
                  <View key={report.id} style={styles.reportCard}>
                    <View style={styles.reportHeader}>
                      <Text style={styles.reportId}>Report ID: {report.id}</Text>
                      <PillTag 
                        label={report.status} 
                        color={report.status === 'OPEN' ? colors.danger : colors.success} 
                      />
                    </View>
                    <Text style={styles.reportReason}>Reason: {report.reason}</Text>
                    <Text style={styles.reportDate}>{new Date(report.createdAt).toLocaleDateString()}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </View>

      <BottomSheet
        visible={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        title="Edit Post Status"
        actions={statusActions}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    marginBottom: spacing.md,
  },
  details: {
    gap: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    flex: 1,
    ...typography.h2,
    marginRight: spacing.sm,
  },
  price: {
    ...typography.h1,
    color: '#10b981', // green for price
    marginBottom: spacing.md,
  },
  adminSection: {
    marginTop: spacing.xl,
    padding: spacing.md,
    backgroundColor: colors.surfaceHighlight,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  adminTitle: {
    ...typography.h3,
    color: colors.primaryLight,
    marginBottom: spacing.md,
  },
  actionButton: {
    marginBottom: spacing.lg,
  },
  reportsSection: {
    marginTop: spacing.md,
  },
  reportsHeader: {
    ...typography.body,
    fontWeight: 'bold',
    marginBottom: spacing.sm,
    color: colors.danger,
  },
  reportCard: {
    backgroundColor: '#1E2532',
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  reportId: {
    ...typography.caption,
    fontWeight: 'bold',
  },
  reportReason: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  reportDate: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
