import { Ionicons } from "@expo/vector-icons";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { db } from "../firebaseConfig";
import { useTheme } from "../theme/ThemeContext";

type ActivityItem = {
  id: string;
  deviceId: string;
  deviceName: string;
  status: boolean;
  action: string;
  timestamp: any;
};

export default function ActivityHistory() {
  const { colors } = useTheme();

  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  // =====================================================
  // LOAD ACTIVITY HISTORY
  // =====================================================

  useEffect(() => {
    const activityQuery = query(
      collection(db, "activityLogs"),
      orderBy("timestamp", "desc"),
    );

    const unsubscribe = onSnapshot(
      activityQuery,
      (snapshot) => {
        const activityList: ActivityItem[] = snapshot.docs.map((item) => ({
          id: item.id,
          ...(item.data() as Omit<ActivityItem, "id">),
        }));

        setActivities(activityList);
        setLoading(false);
      },
      (error) => {
        console.log("Activity history error:", error);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  // =====================================================
  // FORMAT TIME
  // =====================================================

  const formatTime = (timestamp: any) => {
    if (!timestamp) {
      return "Just now";
    }

    try {
      const date = timestamp.toDate();

      return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Just now";
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#D946EF" />
          <Text style={[styles.loadingText, { color: colors.secondaryText }]}>
            Loading activity history...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // =====================================================
  // SCREEN
  // =====================================================

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <Ionicons name="time-outline" size={34} color="#D946EF" />
          <View style={{ marginLeft: 12 }}>
            <Text style={[styles.title, { color: colors.text }]}>
              Activity History
            </Text>

            <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
              Recent smart home activities
            </Text>
          </View>
        </View>

        {/* EMPTY STATE */}

        {activities.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: colors.card }]}>
            <Ionicons name="time-outline" size={55} color="#C084FC" />

            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No Activity Yet
            </Text>

            <Text style={[styles.emptyText, { color: colors.secondaryText }]}>
              Device activities will appear here.
            </Text>
          </View>
        ) : (
          <View>
            {activities.map((activity) => {
              const isOn = activity.status === true;

              return (
                <View
                  key={activity.id}
                  style={[
                    styles.activityCard,
                    { backgroundColor: colors.card },
                  ]}
                >
                  {/* ICON */}

                  <View
                    style={[
                      styles.iconBox,
                      {
                        backgroundColor: isOn ? "#DCFCE7" : "#FEE2E2",
                      },
                    ]}
                  >
                    <Ionicons
                      name={isOn ? "power-outline" : "power-outline"}
                      size={25}
                      color={isOn ? "#16A34A" : "#DC2626"}
                    />
                  </View>

                  {/* DETAILS */}

                  <View style={styles.details}>
                    <Text style={[styles.deviceName, { color: colors.text }]}>
                      {activity.deviceName}
                    </Text>

                    <Text
                      style={[
                        styles.action,
                        {
                          color: isOn ? "#16A34A" : "#DC2626",
                        },
                      ]}
                    >
                      {activity.action}
                    </Text>

                    <Text
                      style={[styles.time, { color: colors.secondaryText }]}
                    >
                      {formatTime(activity.timestamp)}
                    </Text>
                  </View>

                  {/* STATUS */}

                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor: isOn ? "#DCFCE7" : "#FEE2E2",
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: isOn ? "#16A34A" : "#DC2626",
                        fontWeight: "700",
                        fontSize: 12,
                      }}
                    >
                      {activity.action}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// =========================================================
// STYLES
// =========================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 25,
  },

  title: {
    fontSize: 27,
    fontWeight: "700",
  },

  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },

  activityCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 22,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#3B2D50",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3B234F",
    borderWidth: 1,
    borderColor: "#A855F7",
  },
  details: {
    flex: 1,
    marginLeft: 14,
  },

  deviceName: {
    fontSize: 16,
    fontWeight: "700",
  },

  action: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 3,
  },

  time: {
    fontSize: 12,
    marginTop: 5,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },

  emptyCard: {
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    marginTop: 20,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 15,
  },

  emptyText: {
    fontSize: 14,
    marginTop: 6,
    textAlign: "center",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
});
