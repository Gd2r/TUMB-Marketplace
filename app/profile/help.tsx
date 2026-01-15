import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HelpCenterScreen() {
  const router = useRouter();

  const faqs = [
    {
      question: "How do I buy an item?",
      answer: "Navigate to the Chat Bot and type 'buy [item]' or use the quick action menus. The bot will search the marketplace and provide matching cards. Click 'View' to see order details."
    },
    {
      question: "How do I sell an item?",
      answer: "Type 'sell' in the Chat Bot. The bot will guide you step-by-step to provide a title, description, category, and price. Once confirmed, your listing immediately goes active."
    },
    {
      question: "What does 'Pending' status mean?",
      answer: "When a buyer requests an item, it goes into Pending. The buyer and seller must meet in person to exchange the item. Once done, the admin will mark it Sold or Cancelled."
    },
    {
      question: "How do I report a suspicious listing?",
      answer: "Use the 'Report' button on the item card inside the Chat flow. Provide a reason, and our Admin team will review the listing."
    }
  ];

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        
        <View style={styles.faqList}>
          {faqs.map((faq, index) => (
            <View key={index} style={styles.faqCard}>
              <View style={styles.questionRow}>
                <Ionicons name="help-circle" size={20} color={colors.primaryLight} />
                <Text style={styles.question}>{faq.question}</Text>
              </View>
              <Text style={styles.answer}>{faq.answer}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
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
    marginBottom: spacing.md,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.h2,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  faqList: {
    gap: spacing.md,
  },
  faqCard: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  question: {
    ...typography.body,
    color: colors.text,
    fontWeight: 'bold',
    flex: 1,
  },
  answer: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
    paddingLeft: spacing.xl + 4, // Aligns under the text, not the icon
  },
});
