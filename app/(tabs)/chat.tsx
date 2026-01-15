import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { ChatBubble } from '../../src/components/ChatBubble';
import { ChatInputBar } from '../../src/components/ChatInputBar';
import { ChatActionCard } from '../../src/components/ChatActionCard';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useChatFlow } from '../../src/chat/useChatFlow';
import { 
  OrderSummaryCard, 
  ListingPreviewCard, 
  ComparisonCard, 
  SearchResultsCard 
} from '../../src/components/ChatCards';

export default function ChatTab() {
  const { messages, handleInput, resetFlow } = useChatFlow();
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Slight delay to allow layout to settle before scrolling
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  return (
    <KeyboardAvoidingView 
      style={styles.keyboardContainer} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Screen style={styles.container} safeArea>
        {/* Custom Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatarContainer}>
              <Ionicons name="logo-android" size={20} color={colors.primaryLight} />
              <View style={styles.onlineDot} />
            </View>
            <View>
              <Text style={styles.headerTitle}>TUMB Bot</Text>
              <Text style={styles.headerSubtitle}>Online</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => {
            resetFlow();
            handleInput('menu'); // Automatically trigger the menu command
          }}>
            <Ionicons name="ellipsis-vertical" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <ScrollView 
          ref={scrollViewRef}
          style={styles.chatArea} 
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.datePillContainer}>
            <View style={styles.datePill}>
              <Text style={styles.dateText}>Today 9:41 AM</Text>
            </View>
          </View>

          {messages.map((msg) => (
            <React.Fragment key={msg.id}>
              <ChatBubble text={msg.text} isOwn={msg.isOwn} senderName={msg.senderName} />
              
              {msg.cardType === 'quick_actions' && (
                <View style={styles.quickActionsContainer}>
                  <ChatActionCard 
                    title="Buy & Browse" 
                    subtitle="Shop local student deals" 
                    icon="bag-handle" 
                    onPress={() => handleInput('buy')} 
                  />
                  <ChatActionCard 
                    title="Sell an Item" 
                    subtitle="Post a listing in seconds" 
                    icon="camera" 
                    onPress={() => handleInput('sell')} 
                  />
                  <ChatActionCard 
                    title="Manage My Posts" 
                    subtitle="Edit active listings" 
                    icon="list" 
                    onPress={() => handleInput('manage')} 
                  />
                  <ChatActionCard 
                    title="Compare Items" 
                    subtitle="Price & feature check" 
                    icon="swap-horizontal" 
                    onPress={() => handleInput('compare')} 
                  />
                  <ChatActionCard 
                    title="Recommendation" 
                    subtitle="Based on your interests" 
                    icon="sparkles" 
                    isNew
                    onPress={() => handleInput('recommendation')} 
                  />
                  <ChatActionCard 
                    title="Report a Problem" 
                    subtitle="Help & Support" 
                    icon="warning" 
                    onPress={() => handleInput('report')} 
                  />
                </View>
              )}

              {msg.cardType === 'order_summary' && (
                <View style={styles.cardWrapper}>
                  <OrderSummaryCard data={msg.cardData} />
                </View>
              )}
              
              {msg.cardType === 'listing_preview' && (
                <View style={styles.cardWrapper}>
                  <ListingPreviewCard item={msg.cardData} />
                </View>
              )}
              
              {msg.cardType === 'comparison' && (
                <View style={styles.cardWrapper}>
                  <ComparisonCard data={msg.cardData} />
                </View>
              )}
              
              {msg.cardType === 'search_results' && (
                <View style={styles.cardWrapper}>
                  <SearchResultsCard results={msg.cardData} />
                </View>
              )}
            </React.Fragment>
          ))}
        </ScrollView>

        <ChatInputBar onSend={handleInput} />
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background, // Ensure full dark background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: '#1E293B',
  },
  headerTitle: {
    ...typography.h3,
    color: colors.text,
  },
  headerSubtitle: {
    ...typography.caption,
    color: colors.success,
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  datePillContainer: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  datePill: {
    backgroundColor: colors.surfaceHighlight,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dateText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  quickActionsContainer: {
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    marginLeft: 40, // align with the start of the bot's chat bubble
    gap: spacing.sm,
  },
  cardWrapper: {
    marginLeft: 40,
    marginBottom: spacing.md,
  },
});
