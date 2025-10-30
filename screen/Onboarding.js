import { Image, StyleSheet, Text, View } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';

const slides = [
  { key: '1', title: "مرحبا بك!", subtitle:"ابدأ رحلتك معنا", image: require('..assets/images/阅读扁平矢量人物插画阅读28果冻_画板 1.png') },
  { key: '2', title: "سهولة الاستخدام", subtitle:"التطبيق سهل وسلس", image: require('..assets/images/阅读扁平矢量人物插画阅读28果冻_画板 1 (1).png') },
  { key: '3', title: "ابدأ الآن", subtitle:"لنبدأ رحلتنا!", image: require('..assets/images/阅读扁平矢量人物插画阅读28果冻_画板 1 (2).png') },
];

const Onboarding = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <View style={[styles.slide, { backgroundColor:item.backgroundColor }]}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  );

  const onDone = () => {
    navigation.replace('Home');
  };

  return <AppIntroSlider renderItem={renderItem} data={slides} onDone={onDone} />;
};

const styles = StyleSheet.create({
  slide: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  image: { width:200, height:200, marginBottom:30 },
  title: { fontSize:24, fontWeight:'bold', marginBottom:10, color:'#fff', textAlign:'center' },
  subtitle: { fontSize:16, color:'#fff', textAlign:'center' },
});

export default Onboarding;
