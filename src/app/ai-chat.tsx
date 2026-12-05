import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ChatMessage = {
  id: string;
  text: string;
  sender: "user" | "bot";
};

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const scrollViewRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "bot",
      text:
        "👋 Hello! I am your Smart Home AI Assistant.\n\n" +
        "You can ask me anything. How can I help you?",
    },
  ]);

  // --------------------------------------------------
  // SCROLL TO BOTTOM
  // --------------------------------------------------

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({
        animated: true,
      });
    }, 100);
  };

  // --------------------------------------------------
  // SEND TEXT MESSAGE
  // --------------------------------------------------

  const sendMessage = async (customMessage?: string) => {
    const userMessage = (customMessage ?? message).trim();

    if (!userMessage || loading) {
      return;
    }

    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      text: userMessage,
      sender: "user",
    };

    setMessages((previousMessages) => [...previousMessages, newUserMessage]);

    setMessage("");
    setLoading(true);

    scrollToBottom();

    try {
      // Android Emulator -> PC
      const API_URL = "http://192.168.43.27:8000/chat";
      console.log("Sending message:", userMessage);
      console.log("API URL:", API_URL);

      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const responseText = await response.text();

      console.log("Backend response:", responseText);

      if (!response.ok) {
        throw new Error(`Server error ${response.status}: ${responseText}`);
      }

      let data: any;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error("Backend returned invalid JSON.");
      }

      if (!data.reply) {
        throw new Error("Backend response does not contain 'reply'.");
      }

      const botReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: data.reply,
        sender: "bot",
      };

      setMessages((previousMessages) => [...previousMessages, botReply]);
    } catch (error: any) {
      console.log("AI CHAT ERROR:", error);

      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text:
          "❌ AI Server Error\n\n" +
          (error?.message || "Unable to connect to AI server."),
        sender: "bot",
      };

      setMessages((previousMessages) => [...previousMessages, errorMessage]);

      Alert.alert(
        "AI Connection Error",
        error?.message || "Please check the Python backend.",
      );
    } finally {
      setLoading(false);
      scrollToBottom();
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}>
          <Ionicons name="arrow-back" size={30} color="#fff" />
        </TouchableOpacity>

        <View style={styles.titleContainer}>
          <View style={styles.botIcon}>
            <Ionicons name="sparkles" size={20} color="#fff" />
          </View>

          <View>
            <Text style={styles.title}>Smart Home AI</Text>

            <Text style={styles.status}>● Online</Text>
          </View>
        </View>
      </View>

      {/* CHAT */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.chatArea}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {messages.map((item) => (
          <View
            key={item.id}
            style={[
              styles.messageBubble,
              item.sender === "user" ? styles.userMessage : styles.botMessage,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                item.sender === "user" ? styles.userText : styles.botText,
              ]}
            >
              {item.text}
            </Text>
          </View>
        ))}

        {loading && (
          <View
            style={[
              styles.messageBubble,
              styles.botMessage,
              styles.loadingMessage,
            ]}
          >
            <ActivityIndicator color="#60A5FA" />

            <Text style={styles.typingText}>AI is thinking...</Text>
          </View>
        )}
      </ScrollView>

      {/* INPUT */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Ask me anything..."
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          multiline
          maxLength={1000}
          editable={!loading}
        />

        {/* SEND */}
        <TouchableOpacity
          style={[
            styles.sendButton,
            (!message.trim() || loading) && styles.disabledButton,
          ]}
          onPress={() => sendMessage()}
          disabled={!message.trim() || loading}
          activeOpacity={0.8}
        >
          <Ionicons name="send" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#1E293B",
  },

  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 18,
  },

  botIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  status: {
    color: "#22C55E",
    fontSize: 12,
    marginTop: 2,
  },

  chatArea: {
    flex: 1,
  },

  chatContent: {
    padding: 16,
    paddingBottom: 25,
  },

  messageBubble: {
    maxWidth: "82%",
    padding: 14,
    borderRadius: 18,
    marginBottom: 12,
  },

  userMessage: {
    backgroundColor: "#2563EB",
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },

  botMessage: {
    backgroundColor: "#1E293B",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },

  messageText: {
    fontSize: 16,
    lineHeight: 23,
  },

  userText: {
    color: "#fff",
  },

  botText: {
    color: "#E2E8F0",
  },

  loadingMessage: {
    flexDirection: "row",
    alignItems: "center",
  },

  typingText: {
    color: "#94A3B8",
    marginLeft: 10,
    fontSize: 14,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#1E293B",
  },

  input: {
    flex: 1,
    minHeight: 55,
    maxHeight: 110,
    backgroundColor: "#1E293B",
    color: "#fff",
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
  },

  sendButton: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },

  disabledButton: {
    opacity: 0.5,
  },
});
