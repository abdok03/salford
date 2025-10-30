import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/welcome'); //     
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <Image
          source={require('../assets/images/logo 2.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
        {/* <Text style={styles.title}>SALFORD</Text>
        <Text style={styles.subtitle}>Best Education For You</Text> */}
      </View>

      <View style={styles.bottomShapes}>
        <View style={[styles.circle, styles.circle1]} />
        <View style={[styles.circle, styles.circle2]} />
        <View style={[styles.circle, styles.circle3]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F2F1', // الخلفية الفاتحة
    alignItems: 'center',
    justifyContent: 'center',
  },
  Image:{
 width: 350,
    height: 550,
    marginBottom: 30,
    borderRadius: 20,
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  logo: {
    width: 150,
    height: 150,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#00313F',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#2E9AA6',
    marginTop: 4,
  },
  bottomShapes: {
    position: 'absolute',
    bottom: -150,
    width: '100%',
    alignItems: 'center',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
  },
  circle1: {
    width: 500,
    height: 500,
    backgroundColor: '#2E9AA6',
    opacity: 1,
  },
  circle2: {
    width: 400,
    height: 400,
    backgroundColor: '#3EA8AD',
    bottom: 30,
  },
  circle3: {
    width: 300,
    height: 300,
    backgroundColor: '#4BB7B8',
    bottom: 60,
  },
});
