import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { Listing, Order } from '../data/mock';
import { PillTag } from './PillTag';
import { Card } from './Card';
import { Ionicons } from '@expo/vector-icons';
import { ImageViewerModal } from './ImageViewerModal';

export const OrderSummaryCard = ({ data }: { data: { order: Order; item: Listing } }) => {
  const { order, item } = data;
  return (
    <Card style={styles.cardContainer}>
      <View style={styles.cardHeader}>
        <Ionicons name="checkmark-circle" size={20} color={colors.success} />
        <Text style={styles.cardTitle}>Order Summary</Text>
        <View style={{ flex: 1 }} />
        <PillTag label={order.status.toUpperCase()} color={colors.warning} />
      </View>
      <View style={styles.divider} />
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemDetail}>Price: SAR {item.price}</Text>
      <Text style={styles.itemDetail}>Category: {item.category}</Text>
      {order.note ? (
        <View style={styles.noteBox}>
          <Text style={styles.noteText}>"{order.note}"</Text>
        </View>
      ) : null}
    </Card>
  );
};

export const ListingPreviewCard = ({ item }: { item: Listing }) => {
  return (
    <Card style={styles.cardContainer}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>Listing Preview</Text>
        <View style={{ flex: 1 }} />
        <PillTag label={item.status.toUpperCase()} color={colors.success} />
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <Image source={{ uri: item.images?.[0] || 'https://via.placeholder.com/400' }} style={styles.imageThumb} />
        <View style={styles.infoCol}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.priceHighlight}>SAR {item.price}</Text>
          <Text style={styles.itemDetail} numberOfLines={2}>{item.description}</Text>
        </View>
      </View>
      <Text style={styles.idLabel}>Post ID: {item.id}</Text>
    </Card>
  );
};

export const ComparisonCard = ({ data }: { data: { item1: Listing; item2: Listing } }) => {
  const { item1, item2 } = data;
  const [viewerVisible, setViewerVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleOpenImage = (uri?: string) => {
    if (!uri) return;
    setSelectedImage(uri);
    setViewerVisible(true);
  };

  return (
    <>
      <View style={styles.compareWrapper}>
        <View style={styles.compareHeaderBox}>
          <Ionicons name="swap-horizontal" size={16} color={colors.primaryLight} />
          <Text style={styles.compareHeaderTitle}>COMPARISON TABLE</Text>
        </View>
        
        <View style={styles.compareTableGrid}>
          
          {/* Images Row */}
          <View style={styles.gridRow}>
            <View style={[styles.gridCellHeader, styles.gridCellEmpty]} />
            <View style={styles.gridCell}>
              <View style={styles.compareImageContainer}>
                <Image source={{ uri: item1.images?.[0] || 'https://via.placeholder.com/400' }} style={styles.compareImageImg} />
              </View>
            </View>
            <View style={styles.gridCell}>
              <View style={styles.compareImageContainer}>
                <Image source={{ uri: item2.images?.[0] || 'https://via.placeholder.com/400' }} style={styles.compareImageImg} />
              </View>
            </View>
          </View>

          {/* Item Name Row */}
          <View style={styles.gridRow}>
            <View style={styles.gridCellHeader}>
              <Text style={styles.gridRowLabel}>Item Name</Text>
            </View>
            <View style={styles.gridCell}>
              <Text style={styles.gridValueBold}>{item1.title}</Text>
            </View>
            <View style={styles.gridCell}>
              <Text style={styles.gridValueBold}>{item2.title}</Text>
            </View>
          </View>

          {/* Post ID Row */}
          <View style={styles.gridRow}>
            <View style={styles.gridCellHeader}>
              <Text style={styles.gridRowLabel}>Post ID</Text>
            </View>
            <View style={styles.gridCell}>
              <Text style={styles.gridValueItalic}>#{item1.id}</Text>
            </View>
            <View style={styles.gridCell}>
              <Text style={styles.gridValueItalic}>#{item2.id}</Text>
            </View>
          </View>

          {/* Price Row */}
          <View style={styles.gridRow}>
            <View style={styles.gridCellHeader}>
              <Text style={styles.gridRowLabel}>Price</Text>
            </View>
            <View style={styles.gridCell}>
              <Text style={styles.gridValueBlue}>{item1.price} SAR</Text>
            </View>
            <View style={styles.gridCell}>
              <Text style={styles.gridValueBlue}>{item2.price} SAR</Text>
            </View>
          </View>

          {/* Description Row */}
          <View style={styles.gridRow}>
            <View style={styles.gridCellHeader}>
              <Text style={styles.gridRowLabel}>Description</Text>
            </View>
            <View style={styles.gridCell}>
              <Text style={styles.gridValueItalic}>
                {item1.description || 'No description available.'}
              </Text>
            </View>
            <View style={styles.gridCell}>
              <Text style={styles.gridValueItalic}>
                {item2.description || 'No description available.'}
              </Text>
            </View>
          </View>

          {/* Category Row */}
          <View style={styles.gridRow}>
            <View style={styles.gridCellHeader}>
              <Text style={styles.gridRowLabel}>Category</Text>
            </View>
            <View style={styles.gridCell}>
              <View style={styles.categoryPill}>
                <Text style={styles.categoryPillText}>{item1.category}</Text>
              </View>
            </View>
            <View style={styles.gridCell}>
              <View style={styles.categoryPill}>
                <Text style={styles.categoryPillText}>{item2.category}</Text>
              </View>
            </View>
          </View>

          {/* Action Row */}
          <View style={[styles.gridRow, styles.gridRowLast]}>
            <View style={[styles.gridCellHeader, styles.gridCellEmpty]} />
            <View style={styles.gridCell}>
              <TouchableOpacity 
                style={styles.gridButtonPrimary}
                onPress={() => handleOpenImage(item1.images?.[0])}
              >
                <Text style={styles.gridButtonTextWhite}>View</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.gridCell}>
              <TouchableOpacity 
                style={styles.gridButtonPrimary}
                onPress={() => handleOpenImage(item2.images?.[0])}
              >
                <Text style={styles.gridButtonTextWhite}>View</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </View>
      <ImageViewerModal 
        visible={viewerVisible} 
        imageUri={selectedImage} 
        onClose={() => setViewerVisible(false)} 
      />
    </>
  );
};

export const SearchResultsCard = ({ results }: { results: Listing[] }) => {
  const [viewerVisible, setViewerVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleOpenImage = (uri?: string) => {
    if (!uri) return;
    setSelectedImage(uri);
    setViewerVisible(true);
  };

  return (
    <>
      <View style={styles.resultsContainer}>
        {results.map(item => (
          <Card key={item.id} style={styles.resultItem}>
            <View style={styles.row}>
              <Image source={{ uri: item.images?.[0] || 'https://via.placeholder.com/400' }} style={styles.imageThumbSmall} />
              <View style={styles.infoCol}>
                <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.priceHighlight}>SAR {item.price}</Text>
                <Text style={styles.idLabel}>ID: {item.id}</Text>
              </View>
              <TouchableOpacity 
                style={styles.viewButton}
                onPress={() => handleOpenImage(item.images?.[0])}
              >
                <Text style={styles.viewButtonText}>View</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}
      </View>
      <ImageViewerModal 
        visible={viewerVisible} 
        imageUri={selectedImage} 
        onClose={() => setViewerVisible(false)} 
      />
    </>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#1B2430',
    borderColor: colors.border,
    padding: spacing.md,
    marginTop: spacing.sm,
    maxWidth: '90%',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  cardTitle: {
    ...typography.h3,
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  itemTitle: {
    ...typography.h3,
    marginBottom: 4,
  },
  itemDetail: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  priceHighlight: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.primaryLight,
    marginBottom: 4,
  },
  noteBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: spacing.sm,
    borderRadius: 8,
    marginTop: spacing.sm,
  },
  noteText: {
    ...typography.body,
    fontStyle: 'italic',
    color: colors.textSecondary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageThumb: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: spacing.md,
    backgroundColor: colors.surfaceHighlight,
  },
  imageThumbSmall: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginRight: spacing.sm,
    backgroundColor: colors.surfaceHighlight,
  },
  infoCol: {
    flex: 1,
  },
  idLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontSize: 10,
  },
  compareWrapper: {
    backgroundColor: '#1E2532',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2E3A4E',
    overflow: 'hidden',
    marginTop: spacing.sm,
    maxWidth: '95%',
  },
  compareHeaderBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#2E3A4E',
  },
  compareHeaderTitle: {
    ...typography.caption,
    color: colors.text,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  compareTableGrid: {
    flexDirection: 'column',
  },
  gridRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#2E3A4E',
  },
  gridRowLast: {
    borderBottomWidth: 0,
    paddingBottom: spacing.sm, // little padding at the bottom of the card
  },
  gridCellHeader: {
    width: 80, // Fixed width for labels column
    padding: spacing.sm,
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: '#2E3A4E',
  },
  gridCellEmpty: {
    borderRightWidth: 1, 
  },
  gridCell: {
    flex: 1,
    padding: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#2E3A4E',
  },
  gridRowLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  gridValueBold: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
  },
  gridValueBlue: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.primaryLight,
  },
  gridValueItalic: {
    ...typography.caption,
    fontStyle: 'italic',
    color: colors.textSecondary,
    textAlign: 'center',
  },
  compareImageContainer: {
    width: 70,
    height: 70,
    borderRadius: 12, // More rounded than before
    overflow: 'hidden',
    backgroundColor: '#fff', // White background behind image
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
  compareImageImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  categoryPill: {
    borderWidth: 1,
    borderColor: '#42506B',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  categoryPillText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 10,
  },
  gridButtonSecondary: {
    backgroundColor: '#334155',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
  },
  gridButtonPrimary: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
  },
  gridButtonTextWhite: {
    ...typography.caption,
    color: '#fff',
    fontWeight: 'bold',
  },
  resultsContainer: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  resultItem: {
    padding: spacing.sm,
    maxWidth: '90%',
  },
  viewButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: 12,
  },
  viewButtonText: {
    ...typography.caption,
    color: '#fff',
    fontWeight: 'bold',
  },
});
