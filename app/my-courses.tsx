import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FloatingMenu from './components/FloatingMenu';

export default function MyCourses() {
  const courses = [
    {
      title: 'Introduction To\nProgramming',
      author: 'John Smith',
      progress: 75,
      lessons: 48,
      duration: '2hr 45min',
      time: '39min',
      image: require('../assets/images/0fc7964757c8ea8dc519cf62dfbce8a52dc3f50e.png'),
    },
    {
      title: 'UI Design With Figma',
      author: 'John Smith',
      progress: 50,
      lessons: 48,
      duration: '2hr 45min',
      time: '39min',
      image: require('../assets/images/0fc7964757c8ea8dc519cf62dfbce8a52dc3f50e.png'),
    },
    {
      title: 'Build Own Portfolio',
      author: 'John Smith',
      progress: 100,
      lessons: 48,
      duration: '2hr 45min',
      time: '39min',
      image: require('../assets/images/0fc7964757c8ea8dc519cf62dfbce8a52dc3f50e.png'),
    },
  ];

  const renderProgressWithDots = (progress: number) => {
    const totalDots = 3; 
    const dots = [];
    for (let i = 0; i < totalDots; i++) {
      const isFilled = progress >= ((i + 1) / totalDots) * 100;
      dots.push(
        <View
          key={i}
          style={[
            styles.progressDot,
            { backgroundColor: isFilled ? '#2563EB' : '#E5E7EB' },
          ]}
        />
      );
    }
    return (
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
        <View style={styles.dotContainer}>{dots}</View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>

    <View style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialCommunityIcons name='arrow-left' size={24} color='#333' />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Courses</Text>
        <TouchableOpacity>
            <Ionicons name='notifications-outline' size={24} color='#333'/>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {courses.map((item, index) => (
          <View key={index} style={styles.courseCard}>

            <View style={styles.progressRow}>
                <Text style={styles.progressText}>{item.progress}% to complete</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <MaterialCommunityIcons name="clock-outline" size={16} color="#2563EB" style={{ marginRight: 4 }} />
                <Text style={styles.progressTime}>{item.time}</Text>
              </View>
            </View>

            {renderProgressWithDots(item.progress)}

            <View style={styles.courseContent}>
              {/* النص على اليسار */}
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.author}>By: {item.author}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                  <Ionicons name="book-outline" size={16} color="#2563EB" style={{ marginRight: 4 }} />
                  <Text style={styles.details}>
                    {item.lessons} Lessons • {item.duration}
                  </Text>
                </View>
              </View>

              <Image source={item.image} style={styles.courseImage} />
            </View>
          </View>
        ))}

     
      </ScrollView>
      
    </View>
    <FloatingMenu />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F8', paddingHorizontal: 20, paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#111827' },
  courseCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  progressTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  progressText: {
    fontSize: 15,
    color: '#087E8B',
  },
  progressBar: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    marginBottom: 10,
    justifyContent: 'center',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 6,
    position: 'absolute',
    left: 0,
    top: 0,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
  },
  progressDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#2563EB',
  },
  courseContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  courseImage: { width: 80, height: 60, borderRadius: 12 },
  title: { fontSize: 15, fontWeight: '600', color: '#111827' },
  author: { fontSize: 12, color: '#087E8B', marginVertical: 2 },
  details: { fontSize: 12, color: '#9CA3AF' },
  addBtn: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#3B82F6',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 25,
    shadowColor: '#3B82F6',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  addIcon: { color: '#fff', fontSize: 32, fontWeight: '600' },
});
