import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FloatingMenu from './components/FloatingMenu';
import { useUser } from './components/UserContext';

type UserType = {
  _id: string;
  name: string;
  email: string;
  avatarUrl?: string;
};

const API_URL = 'http://192.168.1.201:5000/api/profile';

export default function Profile() {
  const { user, setUser } = useUser();
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user?._id) {
      setLoading(false);
      return;
    }
    fetchUser();
  }, [user]);

  const fetchUser = async () => {
    try {
      const res = await fetch(`${API_URL}/${user!._id}`);
      const data: UserType = await res.json();
      setUser(data); // تحديث السياق
      setName(data.name ?? '');
      setEmail(data.email ?? '');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to fetch user data');
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      uploadImage(result.assets[0].uri);
    }
  };

  const uploadImage = async (uri: string) => {
    if (!user?._id) return;
    const formData = new FormData();
    formData.append('avatar', {
      uri,
      name: 'avatar.jpg',
      type: 'image/jpeg',
    } as any);

    try {
      const res = await fetch(`${API_URL}/${user._id}`, {
        method: 'PUT',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      const data: UserType = await res.json();
      if (res.ok) setUser(data);
      else Alert.alert('Error', 'Failed to upload image');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to upload image');
    }
  };

  const saveProfile = async () => {
    if (!user?._id) return;
    setSaving(true);
    try {
      // نحتفظ بالصورة الحالية ونعدل الاسم والإيميل
      const updatedUser: UserType = {
         _id: user._id,
        name: name,
        email: email,
      };

      const res = await fetch(`${API_URL}/${user._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUser),
      });

      const data: UserType = await res.json();

      if (res.ok) {
        setUser(data); // تحديث السياق
        Alert.alert('Success', 'Profile updated successfully');
      } else {
        Alert.alert('Error', 'Failed to update profile');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Ionicons name="arrow-back" size={22} color="#1D1D1D" />
          <Text style={styles.headerTitle}>Profile</Text>
          <Ionicons name="notifications-outline" size={22} color="#1D1D1D" />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          <TouchableOpacity style={styles.profileCard} onPress={pickImage}>
            <Image
              source={{
                uri: user?.avatarUrl
                  ? `http://192.168.1.201:5000${user.avatarUrl}`
                  : 'https://via.placeholder.com/60',
              }}
              style={styles.profileImage}
            />
            <View style={{ flex: 1 }}>
              <TextInput style={styles.nameInput} value={name} onChangeText={setName} placeholder="Name" />
              <TextInput
                style={styles.emailInput}
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                keyboardType="email-address"
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.saveButton, saving && { opacity: 0.6 }]}
            onPress={saveProfile}
            disabled={saving}
          >
            <Text style={styles.saveButtonText}>{saving ? 'Saving...' : 'Save Changes'}</Text>
          </TouchableOpacity>

          <View style={styles.optionsContainer}>
            <Option title="Your Current Courses" />
            <Option title="Your History" />
            <Option title="Certifications Earned" />
            <Option title="Settings" />
          </View>
        </ScrollView>

        <FloatingMenu />
      </View>
    </SafeAreaView>
    </>
  );
}

const Option = ({ title }: { title: string }) => (
  <TouchableOpacity style={styles.optionBox}>
    <Text style={styles.optionText}>{title}</Text>
    <View style={styles.optionIcon}>
      <Ionicons
        name="arrow-up-outline"
        size={20}
        color="#fff"
        style={{ transform: [{ rotate: '45deg' }] }}
      />
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FB', paddingHorizontal: 20 ,flexGrow: 1},
  header: { marginTop: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1D1D1D' },
  profileCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 15,
    marginTop: 30,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  profileImage: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  nameInput: { fontSize: 16, fontWeight: '600', color: '#1D1D1D', marginBottom: 3 },
  emailInput: { fontSize: 13, color: '#087E8B' },
  saveButton: { backgroundColor: '#4B7BEC', paddingVertical: 12, borderRadius: 12, alignItems: 'center', marginTop: 15, marginHorizontal: 10, marginBottom: 10 },
  saveButtonText: { color: '#fff', fontWeight: '600' },
  optionsContainer: { marginTop: 25 },
  optionBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 16,
    backgroundColor: '#fff',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  optionText: { fontSize: 15, color: '#1D1D1D', flex: 1 },
  optionIcon: { width: 30, height: 30, backgroundColor: '#4B7BEC', borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginTop: 0 },
});
