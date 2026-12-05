import { Ionicons } from "@expo/vector-icons";
import { doc, updateDoc } from "firebase/firestore";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { logActivity } from "../utils/activityLogger";

import { db } from "../firebaseConfig";
import { useTheme } from "../theme/ThemeContext";

export default function Scenes() {
  const { colors } = useTheme();

  const runScene = async (sceneName: string) => {
    try {
      // =========================
      // GOOD NIGHT
      // =========================
      if (sceneName === "Good Night") {
        await updateDoc(doc(db, "devices", "livingRoomLight"), {
          status: false,
        });

        await updateDoc(doc(db, "devices", "kitchenFan"), {
          status: false,
        });

        await updateDoc(doc(db, "devices", "bedroomAc"), {
          status: false,
        });

        await updateDoc(doc(db, "devices", "mainDoor"), {
          status: false,
        });
        await logActivity("livingRoomLight", "Living Room Light", false);

        await logActivity("kitchenFan", "Kitchen Fan", false);

        await logActivity("bedroomAc", "Bedroom AC", false);

        await logActivity("mainDoor", "Main Door", false);

        Alert.alert(
          "🌙 Good Night",
          "Lights, fan and AC turned OFF. Main door locked.",
        );
      }

      // =========================
      // I'M HOME
      // =========================
      else if (sceneName === "I'm Home") {
        await updateDoc(doc(db, "devices", "livingRoomLight"), {
          status: true,
        });

        await updateDoc(doc(db, "devices", "kitchenFan"), {
          status: true,
        });

        await updateDoc(doc(db, "devices", "bedroomAc"), {
          status: true,
        });

        await updateDoc(doc(db, "devices", "mainDoor"), {
          status: true,
        });
        await logActivity("livingRoomLight", "Living Room Light", true);

        await logActivity("kitchenFan", "Kitchen Fan", true);

        await logActivity("bedroomAc", "Bedroom AC", true);

        await logActivity("mainDoor", "Main Door", true);

        Alert.alert(
          "🏠 I'm Home",
          "Lights, fan and AC turned ON. Main door unlocked.",
        );
      }

      // =========================
      // LEAVING HOME
      // =========================
      else if (sceneName === "Leaving Home") {
        await updateDoc(doc(db, "devices", "livingRoomLight"), {
          status: false,
        });

        await updateDoc(doc(db, "devices", "kitchenFan"), {
          status: false,
        });

        await updateDoc(doc(db, "devices", "bedroomAc"), {
          status: false,
        });

        await updateDoc(doc(db, "devices", "mainDoor"), {
          status: false,
        });
        await logActivity("livingRoomLight", "Living Room Light", false);

        await logActivity("kitchenFan", "Kitchen Fan", false);

        await logActivity("bedroomAc", "Bedroom AC", false);

        await logActivity("mainDoor", "Main Door", false);

        Alert.alert(
          "🚪 Leaving Home",
          "All devices turned OFF. Main door locked.",
        );
      }
    } catch (error) {
      console.log(`${sceneName} scene error:`, error);

      Alert.alert("Error", `Could not activate ${sceneName} scene.`);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* =========================
          PAGE TITLE
      ========================= */}

      <Text
        style={[
          styles.title,
          {
            color: colors.text,
          },
        ]}
      >
        Smart Scenes 🎬
      </Text>

      <Text
        style={[
          styles.subtitle,
          {
            color: colors.secondaryText,
          },
        ]}
      >
        Control multiple devices with one tap
      </Text>

      {/* =========================
          GOOD NIGHT
      ========================= */}

      <TouchableOpacity
        style={[
          styles.sceneCard,
          {
            backgroundColor: colors.card,
          },
        ]}
        onPress={() => runScene("Good Night")}
        activeOpacity={0.85}
      >
        <View style={[styles.iconBox, { backgroundColor: "#a491c5" }]}>
          <Ionicons name="moon" size={30} color="#fff" />
        </View>

        <View style={styles.textContainer}>
          <Text
            style={[
              styles.sceneTitle,
              {
                color: colors.text,
              },
            ]}
          >
            Good Night
          </Text>

          <Text
            style={[
              styles.sceneDescription,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            Turn off devices and secure your home
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={25}
          color={colors.secondaryText}
        />
      </TouchableOpacity>

      {/* =========================
          I'M HOME
      ========================= */}

      <TouchableOpacity
        style={[
          styles.sceneCard,
          {
            backgroundColor: colors.card,
          },
        ]}
        onPress={() => runScene("I'm Home")}
        activeOpacity={0.85}
      >
        <View style={[styles.iconBox, { backgroundColor: "#2563EB" }]}>
          <Ionicons name="home" size={30} color="#fff" />
        </View>
        <View style={styles.textContainer}>
          <Text
            style={[
              styles.sceneTitle,
              {
                color: colors.text,
              },
            ]}
          >
            I'm Home
          </Text>

          <Text
            style={[
              styles.sceneDescription,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            Turn on your home devices
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={25}
          color={colors.secondaryText}
        />
      </TouchableOpacity>

      {/* =========================
          LEAVING HOME
      ========================= */}

      <TouchableOpacity
        style={[
          styles.sceneCard,
          {
            backgroundColor: colors.card,
          },
        ]}
        onPress={() => runScene("Leaving Home")}
        activeOpacity={0.85}
      >
        <View style={[styles.iconBox, { backgroundColor: "#EA580C" }]}>
          <Ionicons name="log-out-outline" size={30} color="#fff" />
        </View>

        <View style={styles.textContainer}>
          <Text
            style={[
              styles.sceneTitle,
              {
                color: colors.text,
              },
            ]}
          >
            Leaving Home
          </Text>

          <Text
            style={[
              styles.sceneDescription,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            Turn off devices and lock your home
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={25}
          color={colors.secondaryText}
        />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 30,
  },

  subtitle: {
    fontSize: 15,
    marginTop: 6,
    marginBottom: 25,
  },

  sceneCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 24,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#2D3B52",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  iconBox: {
    width: 55,
    height: 55,
    borderRadius: 16,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  textContainer: {
    flex: 1,
  },

  sceneTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  sceneDescription: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
});
