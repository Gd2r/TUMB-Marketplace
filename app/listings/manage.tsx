import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';

export default function ManageListingsScreen() {
  return (
    <Screen style={styles.container}>
      <Text style={styles.title}>Manage Listings</Text>
      <Text style={styles.body}>Your active listings will appear here.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.md,
  },
  body: {
    ...typography.body,
  }
});
