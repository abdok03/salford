import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ImageScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* وضع الصورة في الجزء العلوي */}
      <Image
        source={require('../assets/images/welcome.png')}
        style={styles.image}
        resizeMode="cover"  // تأكد من أن الصورة تملأ المساحة المطلوبة
      />
      {/* النص تحت الصورة مع محاذاة للنص لليسار */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>
          Welcome to {'\n'}
          <Text style={styles.salford}>SALFORD</Text>
        </Text>
        <Text style={styles.subtitle}>Unlock the best IT courses for your career growth.</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.replace('/onboarding')}>
          <Text style={styles.buttonText}>Get started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start', // وضع المحتوى من الأعلى
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  image: {
    width: '100%',  // الصورة تغطي كامل العرض
    height: 300,  // حجم الصورة كما هو، يمكنك ضبط هذا الرقم كما تريد
    position: 'absolute',  // وضع الصورة في الأعلى
    top: 0,  // وضع الصورة في أعلى الشاشة
    left: 0,  // محاذاة الصورة من الجهة اليسرى
  },
  textContainer: {
    flex: 1,
    justifyContent: 'flex-start',  // يبدأ النص من الجهة العليا
    alignItems: 'flex-start',  // يبدأ النص من الجهة اليسرى
    marginTop: 300,  // وضع النص أسفل الصورة مباشرة
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  salford: {
    fontSize: 36,
    color: 'blue',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b6b6b',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#40DBD5',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});