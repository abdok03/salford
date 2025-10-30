import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import FloatingMenu from "./components/FloatingMenu";

export default function CourseLessons() {
  const router = useRouter();

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
      <View style={{ flex: 1 }}>
    <View style={styles.container}>
      {/* Header with image and back button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <View style={styles.backCircle}>
            <Ionicons name="chevron-back" size={22} color="#3B4F7A" />
          </View>
        </TouchableOpacity>

        {/* صورة الفيديو */}
        <View style={styles.imageWrapper}>
          <Image
            source={require("../assets/images/0fc7964757c8ea8dc519cf62dfbce8a52dc3f50e.png")}
            style={styles.mainImage}
          />
          <TouchableOpacity style={styles.playBtn}>
            <Ionicons name="play-circle" size={60} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Info Section */}
        <View style={styles.courseInfo}>
          <View style={styles.lessonInfoRow}>
            <Ionicons name="book-outline" size={16} color="#3B4F7A" style={{ marginRight: 5 }} />
            <Text style={styles.subtitle}>48 Lessons • 25 Chapters</Text>
          </View>

          <Text style={styles.title}>UI & UX Design Basic</Text>

          <View style={styles.peopleRow}>
            <Image
              source={require("../assets/images/10a4a5c06c758bc0f172ecc73050ace49a153cc0.png")}
              style={styles.avatar}
            />
            <Image
              source={require("../assets/images/18a8aaba24b19a60f139447c45a464bb3c6a3317.png")}
              style={[styles.avatar, { marginLeft: -10 }]}
            />
            <Image
              source={require("../assets/images/72fa11efb2b45c4023a5bd51f7d482ad3196e86f.png")}
              style={[styles.avatar, { marginLeft: -10 }]}
            />
            <View style={styles.avatarMore}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>+16</Text>
            </View>
          </View>
        </View>

        <Text style={styles.title}>Description</Text>
        <Text style={styles.description}>
          A UI UX designer is a professional who identifies new opportunities to create better user
          experiences. Aesthetically pleasing branding strategies help them effectively reach more
          customers. They also ensure that the end-to-end journey with their products or services
          meets desired outcomes.
        </Text>

        {/* Lessons List */}
        <View style={styles.lessonList}>
          <LessonCard week="Week 1-2" title="Introduction to UI/UX Design" />
          <LessonCard week="Week 3-4" title="User Research and Analysis" />
          <LessonCard week="Week 5-6" title="Wireframing & Prototyping" />

      
        </View>
      </ScrollView>
    </View>
    <FloatingMenu />
    </View>
    </>
  );
}

// 🔹 مكوّن الكاردات
const LessonCard = ({ week, title }: { week: string; title: string }) => (
  <TouchableOpacity style={styles.lessonCard}>
    <View style={styles.iconCircle}>
      <Ionicons name="book-outline" size={20} color="#fff" />
    </View>
    <View>
      <Text style={styles.week}>{week}</Text>
      <Text style={styles.lessonTitle}>{title}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    width: "100%",
    height: 250,
    backgroundColor: "#3B4F7A",
    alignItems: "center",
    justifyContent: "center",
  },
  backBtn: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 10,
  },
  backCircle: {
    backgroundColor: "#fff",
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  imageWrapper: {
    width: "100%",
    height: "100%",
  },
  mainImage: {
    width: "100%",
    height: "100%",
  },
  playBtn: {
    position: "absolute",
    top: "40%",
    left: "43%",
  },
  content: {
    paddingHorizontal: 20,
    marginTop: 15,
  },
  courseInfo: {
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
    marginTop: 5,
  },
  lessonInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
  },
  subtitle: {
    fontSize: 13,
    color: "#555",
  },
  peopleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarMore: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#3B4F7A",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: -10,
  },
  description: {
    fontSize: 16,
    color: "#666",
    lineHeight: 22,
    marginBottom: 25,
    marginTop: 25,
  },
  lessonList: {
    gap: 12,
  },
  lessonCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
  },
  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#3B4F7A", // 🔹 الأزرق بدل الرمادي
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  week: {
    fontSize: 13,
    color: "#666",
  },
  lessonTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
  },
  addLesson: {
    alignSelf: "center",
    backgroundColor: "#3B4F7A",
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
});
