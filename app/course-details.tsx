import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import FloatingMenu from "./components/FloatingMenu";

export default function CourseDetails() {
  const router = useRouter();

  const lessons = [
    { title: "Advance Prototyping", time: "2hr 45min" },
    { title: "UI Design With Figma", time: "2hr 45min" },
    { title: "How To Become UX Designer", time: "2hr 45min" },
    { title: "Art Director & Design Leadership", time: "2hr 45min" },
  ];

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={{ flex: 1 }}>
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="#222" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Course Details</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={22} color="#222" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Course Info */}
        <View style={styles.courseInfo}>
          <Text style={styles.courseLabel}>Course 1</Text>
          <Text style={styles.courseTitle}>UI & UX Design Basic</Text>
          <Text style={styles.courseDesc}>
            UI Refers To The Screens, Buttons, Toggles, Icons, And Other Visual...
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statsBox}>
              <Text style={styles.statsText}>16 Courses</Text>
            </View>
            <View style={[styles.statsBox, { backgroundColor: "#FDCB5D" }]}>
              <Text style={styles.statsText}>235+ Lessons</Text>
            </View>
          </View>
        </View>

        <View style={styles.lessonList}>
          {lessons.map((item, index) => (
            <View key={index} style={styles.lessonItemWrapper}>
              <TouchableOpacity style={styles.lessonTopButton}
              onPress={()=> router.push('/course-lessons')}
              >
                <View style={{ transform: [{ rotate: "45deg" }] }}>
                  <Ionicons name="arrow-up-outline" size={16} color="#fff" />
                </View>
              </TouchableOpacity>

              <View style={styles.lessonItemContent}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.lessonTitle}>{item.title}</Text>
                  <View style={styles.lessonSubRow}>
                    <Ionicons name="book-outline" size={14} color="#555" />
                    <Text style={styles.lessonSub}> 48 Lessons • 25 Chapters</Text>
                  </View>
                </View>

                {/* وقت الدرس تحت الزر */}
                <View style={styles.lessonTimeWrapper}>
                  <Text style={styles.lessonTime}>{item.time}</Text>
                </View>
              </View>
            </View>
          ))}

      
        </View>
      </ScrollView>
    </View>
    <FloatingMenu /> 
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 20,
    paddingTop: 50,
    flexGrow:1
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },
  courseInfo: {
    marginBottom: 25,
  },
  courseLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  courseTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
  },
  courseDesc: {
    fontSize: 13,
    color: "#888",
    marginTop: 6,
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 15,
    gap: 10,
  },
  statsBox: {
    backgroundColor: "#E9EEF7",
    borderRadius: 44,
    paddingVertical: 6,
    paddingHorizontal: 15,
  },
  statsText: {
    fontSize: 18,
    color: "#000",
    fontWeight: "600",
  },
  lessonList: {
    gap: 12,
  },
  lessonItemWrapper: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    position: "relative",
  },
  lessonTopButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#3B4F7A",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  lessonItemContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  lessonTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
  },
  lessonSubRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  lessonSub: {
    fontSize: 12,
    color: "#777",
  },
  lessonTimeWrapper: {
    position: "absolute",
    top: 38,
    right: 10,
    alignItems: "center",
  },
  lessonTime: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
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
