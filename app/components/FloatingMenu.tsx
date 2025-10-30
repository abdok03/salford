import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { Animated, StyleSheet, TouchableOpacity, View } from "react-native";
import { useUser } from "./UserContext";

export default function FloatingMenu() {
  const router = useRouter();
  const { user } = useUser(); // جلب الـ userId من Context
  const [open, setOpen] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const buttons = [
    { icon: "home-outline", route: "/home" },
    { icon: "book-outline", route: "/Couress" },
    { icon: "add-circle-outline", route: "/course-lessons" },
    { icon: "heart-outline", route: "/my-courses" },
    { icon: "person-outline", route: "/profile" },
  ];

  const toggleMenu = () => {
    const toValue = open ? 0 : 1;
    setOpen(!open);
    Animated.spring(animation, { toValue, friction: 5, useNativeDriver: true }).start();
  };

  const handlePress = (btn: typeof buttons[0]) => {
    toggleMenu();
    if (btn.route === "/profile" && !user) {
      console.warn("User ID not provided!");
      return;
    }
    router.push({
      pathname: btn.route,
      params: btn.route === "/profile" ? { user } : undefined,
    } as any);
  };

  return (
    <View style={styles.container}>
      {buttons.map((btn, i) => {
        const angle = (2 * Math.PI / buttons.length) * i;
        const radius = 70;
        const x = Math.cos(angle - Math.PI / 2) * radius;
        const y = Math.sin(angle - Math.PI / 2) * radius;

        const transformStyle = {
          transform: [
            { translateX: animation.interpolate({ inputRange: [0, 1], outputRange: [0, x] }) },
            { translateY: animation.interpolate({ inputRange: [0, 1], outputRange: [0, y] }) },
            { scale: animation },
          ],
          opacity: animation,
        };

        return (
          <Animated.View key={i} style={[styles.iconWrapper, transformStyle]}>
            <TouchableOpacity onPress={() => handlePress(btn)} style={styles.smallButton}>
              <Ionicons name={btn.icon as any} size={22} color="#fff" />
            </TouchableOpacity>
          </Animated.View>
        );
      })}

      <TouchableOpacity onPress={toggleMenu} style={styles.mainButton}>
        <Ionicons name={open ? "close" : "add"} size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: "absolute", bottom: 100, alignSelf: "center", alignItems: "center" },
  mainButton: { width: 65, height: 65, borderRadius: 40, backgroundColor: "#3B4F7A", justifyContent: "center", alignItems: "center", elevation: 6 },
  smallButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#3B4F7A", justifyContent: "center", alignItems: "center", elevation: 4 },
  iconWrapper: { position: "absolute", bottom: 0 },
});
