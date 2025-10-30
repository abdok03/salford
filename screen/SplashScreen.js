import { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000); // 2 ثواني
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require('..assets/images/logo 2.png')} style={styles.logo} />
      <Text style={styles.text}>Welcome to MyApp</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#fff' },
  logo: { width:150, height:150, marginBottom:20 },
  text: { fontSize:20, fontWeight:'bold' }
});

export default SplashScreen;
