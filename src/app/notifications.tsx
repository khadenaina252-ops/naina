import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { auth, db } from "../firebaseConfig";

import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  read: boolean;
};

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Front Door Camera",
      message: "Live camera is ready to view.",
      time: "2 min ago",
      icon: "videocam",
      color: "#60A5FA",
      read: false,
    },
    {
      id: "2",
      title: "Smart Lights",
      message: "Living Room lights are ON.",
      time: "15 min ago",
      icon: "bulb",
      color: "#FBBF24",
      read: false,
    },
    {
      id: "3",
      title: "Temperature Alert",
      message: "Room temperature is 27°C.",
      time: "30 min ago",
      icon: "thermometer",
      color: "#F97316",
      read: true,
    },
    {
      id: "4",
      title: "Air Conditioner",
      message: "Bedroom AC is currently running.",
      time: "1 hour ago",
      icon: "snow",
      color: "#38BDF8",
      read: true,
    },
    {
      id: "5",
      title: "Main Door",
      message: "Main door is securely locked.",
      time: "2 hours ago",
      icon: "lock-closed",
      color: "#22C55E",
      read: true,
    },
  ]);
  useEffect(() => {
    const loadNotificationStatus = async () => {
      const user = auth.currentUser;

      if (!user) return;

      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));

        if (userDoc.exists()) {
          const data = userDoc.data();

          if (data.notificationReadStatus) {
            setNotifications((previous) =>
              previous.map((item) => ({
                ...item,
                read: data.notificationReadStatus[item.id] ?? item.read,
              })),
            );
          }
        }
      } catch (error) {
        console.log("Notification status loading error:", error);
      }
    };

    loadNotificationStatus();
  }, []);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const markAllAsRead = async () => {
    const updatedNotifications = notifications.map((item) => ({
      ...item,
      read: true,
    }));

    setNotifications(updatedNotifications);

    const user = auth.currentUser;

    if (!user) return;

    try {
      const readStatus: Record<string, boolean> = {};

      updatedNotifications.forEach((notification) => {
        readStatus[notification.id] = true;
      });

      await setDoc(
        doc(db, "users", user.uid),
        {
          notificationReadStatus: readStatus,
        },
        { merge: true },
      );
    } catch (error) {
      console.log("Mark all read error:", error);
    }
  };
  const clearAll = () => {
    Alert.alert(
      "Clear Notifications",
      "Are you sure you want to clear all notifications?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => setNotifications([]),
        },
      ],
    );
  };

  const handleNotificationPress = async (item: Notification) => {
    const updatedNotifications = notifications.map((notification) =>
      notification.id === item.id
        ? { ...notification, read: true }
        : notification,
    );

    setNotifications(updatedNotifications);

    const user = auth.currentUser;

    if (user) {
      try {
        const readStatus: Record<string, boolean> = {};

        updatedNotifications.forEach((notification) => {
          readStatus[notification.id] = notification.read;
        });

        await setDoc(
          doc(db, "users", user.uid),
          {
            notificationReadStatus: readStatus,
          },
          { merge: true },
        );
      } catch (error) {
        console.log("Notification status saving error:", error);
      }
    }

    if (item.id === "1") {
      router.push("/camera");
    } else {
      router.push("/dashboard");
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[styles.notificationCard, !item.read && styles.unreadCard]}
      onPress={() => handleNotificationPress(item)}
      activeOpacity={0.8}
    >
      <View
        style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}
      >
        <Ionicons name={item.icon} size={24} color={item.color} />
      </View>

      <View style={styles.notificationContent}>
        <View style={styles.titleRow}>
          <Text style={styles.notificationTitle}>{item.title}</Text>

          {!item.read && <View style={styles.unreadDot} />}
        </View>

        <Text style={styles.notificationMessage}>{item.message}</Text>

        <Text style={styles.time}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={25} color="#fff" />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Notifications</Text>

          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={clearAll}
          activeOpacity={0.8}
        >
          <Ionicons name="trash-outline" size={22} color="#F87171" />
        </TouchableOpacity>
      </View>

      {/* Action */}
      {notifications.length > 0 && (
        <View style={styles.actionRow}>
          <Text style={styles.sectionTitle}>Recent Alerts</Text>

          {unreadCount > 0 && (
            <TouchableOpacity onPress={markAllAsRead} activeOpacity={0.7}>
              <Text style={styles.markRead}>Mark all as read</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Notifications */}
      {notifications.length > 0 ? (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderNotification}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="notifications-off-outline"
              size={55}
              color="#64748B"
            />
          </View>

          <Text style={styles.emptyTitle}>No Notifications</Text>

          <Text style={styles.emptyText}>
            You're all caught up! New smart home alerts will appear here.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingTop: 55,
    paddingBottom: 18,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1E293B",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitleContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 14,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  badge: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
    paddingHorizontal: 6,
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },

  clearButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1E293B",
    justifyContent: "center",
    alignItems: "center",
  },

  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 12,
  },

  sectionTitle: {
    color: "#CBD5E1",
    fontSize: 16,
    fontWeight: "700",
  },

  markRead: {
    color: "#60A5FA",
    fontSize: 13,
    fontWeight: "600",
  },

  list: {
    paddingHorizontal: 18,
    paddingBottom: 30,
  },

  notificationCard: {
    flexDirection: "row",
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#334155",
  },

  unreadCard: {
    borderColor: "#2563EB",
    backgroundColor: "#172554",
  },

  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  notificationContent: {
    flex: 1,
    marginLeft: 13,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  notificationTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    flex: 1,
  },

  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#3B82F6",
    marginLeft: 8,
  },

  notificationMessage: {
    color: "#94A3B8",
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },

  time: {
    color: "#64748B",
    fontSize: 11,
    marginTop: 7,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },

  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#1E293B",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  emptyTitle: {
    color: "#fff",
    fontSize: 21,
    fontWeight: "bold",
  },

  emptyText: {
    color: "#64748B",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 10,
  },
});
