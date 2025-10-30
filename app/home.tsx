import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import FloatingMenu from './components/FloatingMenu';
import { useUser } from './components/UserContext'; // ✅ استيراد الـ UserContext

const API_URL = "http://192.168.1.201:5000/api/courses";

interface Course {
  _id: string;
  title: string;
  author: string;
  price: number;
  imageUrl: string;
  category: string;
  isTrending: boolean;
}

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useUser(); // ✅ جلب الـ user من الـ context
  const [categories, setCategories] = useState<string[]>([]);
  const [trendingCourses, setTrendingCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, trendingRes] = await Promise.all([
          fetch(`${API_URL}/categories`),
          fetch(`${API_URL}/trending`)
        ]);

        if (!catRes.ok || !trendingRes.ok) {
          throw new Error("Failed to fetch data");
        }

        const catData: string[] = await catRes.json();
        const trendingData: Course[] = await trendingRes.json();

        setCategories(catData);
        setTrendingCourses(trendingData);
      } catch (error: any) {
        Alert.alert("Error", error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredCourses = selectedCategory
    ? trendingCourses.filter(c => c.category === selectedCategory)
    : trendingCourses;

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0B3954" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.hello}>
            Hello, {user?.name || "User"} {/* ✅ الاسم من الـ API */}
          </Text>
          <View style={styles.headerIcons}>
            <Ionicons name="notifications-outline" size={26} color="#000" />
            <Image
              source={{
                uri: user?.avatarUrl
                  ? `http://192.168.1.201:5000${user.avatarUrl}`
                  : 'https://via.placeholder.com/36',
              }}
              style={styles.avatar}
            />
          </View>
        </View>

        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.subTitle}>Let's Learn 🎓</Text>
          <Text style={styles.title}>Something New</Text>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#999" />
          <TextInput placeholder="Search Course" style={styles.input} />
          <Ionicons name="options-outline" size={22} color="#0B3954" />
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
          {categories.map((cat, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
              style={[styles.category, cat === selectedCategory && styles.activeCategory]}
            >
              <Text style={[styles.categoryText, cat === selectedCategory && styles.activeCategoryText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Trending Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending Courses 🔥</Text>
          <TouchableOpacity onPress={() => router.push("/Couress")}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filteredCourses.map(course => (
            <TouchableOpacity
              key={course._id}
              style={styles.courseCard}
              onPress={() => router.push(`/Couress`)}
            >
              <Image source={{ uri: course.imageUrl }} style={styles.courseImage} />
              <View style={styles.priceTag}>
                <Text style={styles.priceText}>${course.price}</Text>
              </View>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.courseAuthor}>By: {course.author}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>
      <FloatingMenu />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF8F6', paddingHorizontal: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40 },
  hello: { fontSize: 16, fontWeight: '600' },
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 36, height: 36, borderRadius: 18 },
  titleContainer: { marginVertical: 20 },
  subTitle: { fontSize: 22, color: '#555' },
  title: { fontSize: 28, fontWeight: '800', color: '#000' },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 12, marginVertical: 10 },
  input: { flex: 1, marginHorizontal: 10 },
  categories: { marginVertical: 15 },
  category: { backgroundColor: '#fff', paddingVertical: 8, paddingHorizontal: 18, borderRadius: 20, marginRight: 10 },
  activeCategory: { backgroundColor: '#0B3954' },
  categoryText: { color: '#000', fontWeight: '500' },
  activeCategoryText: { color: '#fff' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '700' },
  seeAll: { color: '#087E8B' },
  courseCard: { width: 180, marginRight: 15, marginTop: 10 },
  courseImage: { width: '100%', height: 120, borderRadius: 14 },
  priceTag: { position: 'absolute', top: 10, left: 10, backgroundColor: '#fff', borderRadius: 6, paddingHorizontal: 6 },
  priceText: { fontWeight: '700', fontSize: 12 },
  courseTitle: { fontSize: 16, fontWeight: '700', marginTop: 8 },
  courseAuthor: { color: '#087E8B', fontSize: 13 },
});
