import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';

export default function ChatReportScreen() {
  return (
    <Screen style={styles.container}>
      <Text style={styles.title}>Report (Chat)</Text>
      <Text style={styles.body}>Reporting options will appear here.</Text>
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
