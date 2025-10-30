import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useUser } from './components/UserContext'; // ✅ تأكد أن المسار صحيح

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { setUser } = useUser(); // ✅ من الـ Context

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://192.168.1.201:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // ✅ حفظ التوكن إذا اختار "Remember Me"
      if (rememberMe && data.token) {
        await AsyncStorage.setItem('userToken', data.token);
      }

      // ✅ خزّن بيانات المستخدم في الـ Context
      setUser({
        _id: data._id,
        name: data.name ?? 'User',
        email: data.email,
        avatarUrl: data.avatarUrl ?? undefined,
      });

      Alert.alert('Success', 'Logged in successfully!');
      router.replace('/home'); // ✅ بعد الدخول، يروح للصفحة الرئيسية

    } catch (error: any) {
      Alert.alert('Login Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
  <>
<Stack.Screen options={{ headerShown: false }} />
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Enter your details to log in</Text>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color="gray" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="abc@email.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="gray" style={styles.icon} />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? "eye" : "eye-off"} size={20} color="gray" />
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity onPress={handleLogin} style={{ borderRadius: 8, marginBottom: 15 }}>
          <LinearGradient
            colors={['#087E8B', '#0B3954']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.loginButtonGradient}
          >
            <Text style={styles.loginButtonText}>{loading ? 'Logging in...' : 'Login'}</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Remember me & Forgot Password */}
        <View style={styles.row}>
          <View style={[styles.rememberMeContainer, { flexDirection: 'row-reverse' }]}>
            <Text style={styles.smallText}>Remember me</Text>
            <Switch
              value={rememberMe}
              onValueChange={setRememberMe}
              trackColor={{ false: "#ccc", true: "#007AFF" }}
              thumbColor="#fff"
              style={{ marginRight: 10, transform: [{ scale: 0.7 }] }}
            />
          </View>

          <TouchableOpacity>
            <Text style={styles.smallText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.orText}>OR</Text>

        {/* Google Login */}
        <TouchableOpacity style={styles.socialButton}>
          <Image 
            source={{uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png'}}
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Login with Google</Text>
        </TouchableOpacity>

        {/* Apple Login */}
        <TouchableOpacity style={styles.socialButton}>
          <Image 
            source={{uri: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'}}
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Login with Apple</Text>
        </TouchableOpacity>

        {/* Sign Up */}
        <View style={styles.signUpRow}>
          <Text style={styles.smallText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/signup')}> 
            <Text style={[styles.smallText, styles.signUpText]}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
     </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f1f1' },
  scrollContainer: { padding: 20, justifyContent: 'center' ,flexGrow: 1},
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 5, color:'#087e8b' },
  subtitle: { fontSize: 16, color: '#6e6e6e', textAlign: 'center', marginBottom: 20 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: 'gray', borderRadius: 8, paddingHorizontal: 10, marginBottom: 15 },
  icon: { marginRight: 10 },
  input: { height: 50, fontSize: 16 },
  loginButtonGradient: { padding: 15, borderRadius: 25, alignItems: 'center', borderColor: '#0B3954' },
  loginButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  rememberMeContainer: { flexDirection: 'row', alignItems: 'center' },
  smallText: { fontSize: 14, color: 'gray' },
  orText: { textAlign: 'center', marginVertical: 10, fontSize: 16, fontWeight: 'bold', color:"gray", paddingBottom:30 },
  socialButton: { flexDirection: 'row', borderColor: 'gray', borderRadius: 25, padding: 15, alignItems: 'center', marginBottom: 10, backgroundColor: '#fff', textAlign:"center" },
  socialIcon: { width: 20, height: 20, marginRight: 10 },
  socialButtonText: { fontSize: 16, color:"#34312f" },
  signUpRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  signUpText: { color: '#087e8bff', fontWeight: 'bold' },
});
