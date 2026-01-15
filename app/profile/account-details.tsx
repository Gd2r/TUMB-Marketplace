import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Alert, TextInput } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { useAppStore, getFullName } from '../../src/store/useAppStore';
import { typography } from '../../src/theme/typography';
import { spacing } from '../../src/theme/spacing';
import { colors } from '../../src/theme/colors';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { SecondaryButton } from '../../src/components/SecondaryButton';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { TAIBAH_COLLEGES } from '../../src/data/colleges';
import { BottomSheet, BottomSheetAction } from '../../src/components/BottomSheet';

export default function AccountDetailsScreen() {
  const router = useRouter();
  const { sessionUser, updateMyProfile } = useAppStore();
  const user = sessionUser();

  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [collegeId, setCollegeId] = useState(user?.collegeId || '');
  const [avatarUri, setAvatarUri] = useState(user?.avatarUri || '');
  const [isCollegePickerVisible, setIsCollegePickerVisible] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Sorry, we need camera roll permissions to make this work!');
      }
    })();
  }, []);

  if (!user) {
    return (
      <Screen style={styles.container}>
        <Text style={styles.title}>Not logged in</Text>
      </Screen>
    );
  }

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert('Error', 'First name and last name are required.');
      return;
    }
    if (!collegeId) {
      Alert.alert('Error', 'Please select a college.');
      return;
    }

    updateMyProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      collegeId,
      avatarUri: avatarUri || undefined,
    });
    
    Alert.alert('Success', 'Your profile has been updated!');
    router.back();
  };

  const selectedCollegeName = TAIBAH_COLLEGES.find(c => c.id === collegeId)?.name || 'Select a College';
  const initials = (firstName[0] || '') + (lastName[0] || '').toUpperCase();

  const collegeActions: BottomSheetAction[] = TAIBAH_COLLEGES.map(college => ({
    id: college.id,
    label: college.name,
    icon: college.id === collegeId ? 'radio-button-on' : 'radio-button-off',
    onPress: () => setCollegeId(college.id)
  }));

  return (
    <Screen style={styles.container} safeArea>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={colors.text} onPress={() => router.back()} />
        <Text style={styles.headerTitle}>Account Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          {avatarUri ? (
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          ) : (
            <View style={styles.initialsAvatar}>
              <Text style={styles.initialsText}>{initials}</Text>
            </View>
          )}
          <TouchableOpacity style={styles.changePhotoButton} onPress={pickImage}>
            <Ionicons name="camera-outline" size={18} color={colors.primaryLight} />
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Form Fields */}
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>First Name</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={firstName}
                onChangeText={setFirstName}
                placeholder="Enter first name"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Last Name</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={lastName}
                onChangeText={setLastName}
                placeholder="Enter last name"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>College / Department</Text>
            <TouchableOpacity 
              style={styles.collegeSelector}
              onPress={() => setIsCollegePickerVisible(true)}
              activeOpacity={0.8}
            >
              <Ionicons name="school-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <Text style={[styles.collegeSelectorText, !collegeId && styles.placeholderText]}>
                {selectedCollegeName}
              </Text>
              <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <SecondaryButton 
          title="Cancel" 
          onPress={() => router.back()} 
          style={styles.cancelButton} 
        />
        <PrimaryButton 
          title="Save Changes" 
          onPress={handleSave} 
          style={styles.saveButton} 
          disabled={!firstName.trim() || !lastName.trim() || !collegeId}
        />
      </View>

      <BottomSheet
        visible={isCollegePickerVisible}
        onClose={() => setIsCollegePickerVisible(false)}
        title="Select College"
        actions={collegeActions}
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
    marginBottom: spacing.lg,
  },
  headerTitle: {
    ...typography.h2,
  },
  title: {
    ...typography.h1,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: spacing.md,
  },
  initialsAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.surfaceHighlight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  initialsText: {
    ...typography.h1,
    fontSize: 48,
    color: colors.primaryLight,
  },
  changePhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    gap: spacing.xs,
  },
  changePhotoText: {
    ...typography.body,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  form: {
    gap: spacing.lg,
  },
  inputGroup: {
    gap: spacing.xs,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceHighlight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    height: 56,
  },
  inputIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    height: '100%',
  },
  collegeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceHighlight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    height: 56,
  },
  collegeSelectorText: {
    flex: 1,
    ...typography.body,
    color: colors.text,
  },
  placeholderText: {
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 2,
  },
});
