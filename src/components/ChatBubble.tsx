import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { ImageViewerModal } from './ImageViewerModal';

interface ChatBubbleProps {
  text: string;
  isOwn: boolean;
  senderName?: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ text, isOwn, senderName }) => {
  const isImage = text.startsWith('http') || text.startsWith('file://');
  const [viewerVisible, setViewerVisible] = useState(false);

  return (
    <View style={[styles.container, isOwn ? styles.ownContainer : styles.otherContainer]}>
      {!isOwn && senderName && <Text style={styles.senderName}>{senderName.toUpperCase()}</Text>}
      
      {isImage ? (
        <>
          <TouchableOpacity onPress={() => setViewerVisible(true)} style={styles.imageBubble}>
            <Image source={{ uri: text }} style={styles.chatImage} resizeMode="cover" />
          </TouchableOpacity>
          <ImageViewerModal 
            visible={viewerVisible} 
            imageUri={text} 
            onClose={() => setViewerVisible(false)} 
          />
        </>
      ) : (
        <View style={[styles.bubble, isOwn ? styles.ownBubble : styles.otherBubble]}>
          <Text style={[styles.text, isOwn ? styles.ownText : styles.otherText]}>
            {text}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
    maxWidth: '80%',
    alignSelf: 'flex-start',
  },
  ownContainer: {
    alignSelf: 'flex-end',
  },
  otherContainer: {
    alignSelf: 'flex-start',
  },
  senderName: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    marginLeft: spacing.sm,
  },
  bubble: {
    padding: spacing.md,
    borderRadius: 20,
  },
  ownBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: colors.surfaceHighlight,
    borderBottomLeftRadius: 4,
  },
  text: {
    ...typography.body,
    color: colors.text,
  },
  ownText: {
    color: '#ffffff',
  },
  otherText: {
    color: colors.text,
  },
  imageBubble: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  chatImage: {
    width: 200,
    height: 200,
    backgroundColor: colors.surfaceHighlight,
  }
});
