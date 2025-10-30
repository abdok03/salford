import { Stack } from "expo-router";
import React from "react";
import { FlatList, Image, StyleSheet, Text, TextInput, View } from "react-native";
import FloatingMenu from "./components/FloatingMenu";

type Course = {
  id: string;
  title: string;
  author: string;
  price: string;
  image: any;
};

const courses: Course[] = [
  {
    id: "1",
    title: "Introduction To Programming",
    author: "John Smith",
    price: "$250",
    image: require("../assets/images/0fc7964757c8ea8dc519cf62dfbce8a52dc3f50e.png"),
  },
  {
    id: "2",
    title: "Cybersecurity Essentials",
    author: "Mily Davis",
    price: "$250",
    image: require("../assets/images/0fc7964757c8ea8dc519cf62dfbce8a52dc3f50e.png"),
  },
  {
    id: "3",
    title: "UI/UX Design Basics",
    author: "Alex Brown",
    price: "$250",
    image: require("../assets/images/0fc7964757c8ea8dc519cf62dfbce8a52dc3f50e.png"),
  },
];

export default function CoursesScreen() {
  const renderCourse = ({ item }: { item: Course }) => (
    <View style={styles.card}>
      <View>
        <Image source={item.image} style={styles.image} />
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>{item.price}</Text>
        </View>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.author}>
        By: <Text style={styles.authorName}>{item.author}</Text>
      </Text>
    </View>
  );

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <TextInput placeholder="Search Course" style={styles.input} />
        </View>
      </View>

      {/* 🧾 قائمة الكورسات */}
      <FlatList
        data={courses}
        renderItem={renderCourse}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* ➕ الزر العائم كمكون خارجي */}
      <FloatingMenu />
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9EFEC",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingHorizontal: 15,
    height: 45,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    color: "#000",
  },
  card: {
    marginBottom: 25,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 15,
  },
  priceTag: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  priceText: {
    fontWeight: "600",
    fontSize: 13,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
    color: "#1E1E1E",
  },
  author: {
    fontSize: 14,
    color: "#999",
  },
  authorName: {
    color: "#3E9CE9",
    fontWeight: "600",
  },
});
