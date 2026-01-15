import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps, TextStyle } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { Ionicons } from '@expo/vector-icons';

interface Props extends TouchableOpacityProps {
  title: string;
  textStyle?: TextStyle | TextStyle[];
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
}

export const SecondaryButton: React.FC<Props> = ({ title, style, textStyle, icon, iconColor, ...props }) => {
  return (
    <TouchableOpacity
      style={[styles.button, props.disabled && styles.disabled, style]}
      activeOpacity={0.8}
      {...props}
    >
      {icon && (
        <Ionicons 
          name={icon} 
          size={20} 
          color={iconColor || colors.text} 
          style={styles.icon} 
        />
      )}
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: 'transparent',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  icon: {
    marginRight: spacing.sm,
  },
  text: {
    ...typography.h3,
    color: colors.text,
  },
  disabled: {
    opacity: 0.5,
  },
});
