import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';

const { width } = Dimensions.get('window');

const slides = [
  {
    key: '1',
    title: ['Explore a wide range of', 'IT Courses'],
    subtitle: 'From coding to\ncybersecurity, we have it all!',
    image: require('../assets/images/onbordaing2.png'),
    backgroundColor: 'white',
  },
  {
    key: '2',
    title: ['Learn on your own', 'Schedule'],
    subtitle: 'Access courses on the go, anytime, from anywhere.',
    image: require('../assets/images/ONBORDAING1.png'),
    backgroundColor: 'white',
  },
  {
    key: '3',
    title: ['Ready to dive into', 'Learning?'],
    subtitle: 'Access courses on the go, anytime, from anywhere.',
    image: require('../assets/images/onbordaing3.png'),
    backgroundColor: 'white',
  },
];

export default function Onboarding() {
  const router = useRouter();
  const sliderRef = useRef<AppIntroSlider>(null);

  const renderItem = ({ item, index }: { item: typeof slides[0]; index: number }) => {
    const isLast = index === slides.length - 1;

    return (
      <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
        <Image source={item.image} style={styles.image} />

        <View style={styles.textContainer}>
          {/* Title */}
          {item.title.map((line, idx) => (
            <Text
              key={idx}
              style={[
                styles.title,
                idx === 1 && index === 1
                  ? { color: '#087E8B', fontWeight: 'bold' } // كلمة Schedule باللون الأخضر
                  : idx === 1
                  ? { color: '#087E8B', fontWeight: 'bold' }
                  : {},
              ]}
            >
              {line}
            </Text>
          ))}

          {/* Subtitle */}
          {item.subtitle.split('\n').map((line, idx) => (
            <Text key={idx} style={styles.subtitle}>
              {line}
            </Text>
          ))}
        </View>

        {/* Footer Buttons */}
        <View style={styles.footer}>
          {!isLast && (
            <TouchableOpacity style={styles.skipButton} onPress={() => router.replace('/login')}>
              <Text style={[styles.buttonText, { color: '#000' }]}>Skip</Text>
            </TouchableOpacity>
          )}

          {isLast ? (
            <TouchableOpacity onPress={() => router.replace('/login')}>
              <LinearGradient
                colors={['#087E8B', '#0B3954']} // اللونين المختلفين
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.startLearningButton}
              >
                <Text style={styles.startLearningText}>Start Learning</Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => sliderRef.current?.goToSlide(index + 1, true)}
            >
              <Text style={[styles.buttonText, { color: 'black', fontWeight: 'bold' }]}>Next</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <AppIntroSlider
      ref={sliderRef}
      renderItem={renderItem}
      data={slides}
      style={{ backgroundColor: '#fff' }}
      showNextButton={false}
      showDoneButton={false}
      renderPagination={(activeIndex: number) => {
        if (activeIndex === slides.length - 1) return null;

        return (
          <View style={styles.paginationContainer}>
            {slides.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  { backgroundColor: i === activeIndex ? '#000' : '#ccc' },
                ]}
              />
            ))}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 40,
  },
  image: {
    width: 350,
    height: 550,
    marginBottom: 30,
    borderRadius: 40,
  },
  textContainer: {
    width: '90%',
  },
  title: {
    fontSize: 24,
    textAlign: 'left',
    marginBottom: 5,
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'left',
    color: '#6b6b6b',
    marginBottom: 5,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  nextButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  startLearningButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startLearningText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonText: {
    fontSize: 16,
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 90,
    flexDirection: 'row',
    alignSelf: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
});
