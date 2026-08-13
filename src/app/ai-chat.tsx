import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function AIChat() {
  const [message, setMessage] = useState("");

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.title}>Smart Home AI</Text>
      </View>

      <ScrollView style={styles.chatArea}>
        <View style={styles.botMessage}>
          <Text style={styles.botText}>
            👋 Hello Naina!

How can I help you today?
          </Text>
        </View>
      </ScrollView>

      <View style={styles.inputContainer}>

        <TextInput
          placeholder="Ask Smart Home AI..."
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={message}
          onChangeText={setMessage}
        />

        <TouchableOpacity style={styles.sendButton}>
          <Ionicons name="send" size={22} color="#fff" />
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#0F172A",
  },

  header:{
    flexDirection:"row",
    alignItems:"center",
    padding:20,
    marginTop:20,
  },

  title:{
    color:"#fff",
    fontSize:24,
    fontWeight:"bold",
    marginLeft:20,
  },

  chatArea:{
    flex:1,
    paddingHorizontal:20,
  },

  botMessage:{
    backgroundColor:"#1E293B",
    padding:18,
    borderRadius:18,
    marginTop:20,
    alignSelf:"flex-start",
    maxWidth:"85%",
  },

  botText:{
    color:"#fff",
    fontSize:16,
    lineHeight:24,
  },

  inputContainer:{
    flexDirection:"row",
    padding:15,
    alignItems:"center",
  },

  input:{
    flex:1,
    backgroundColor:"#1E293B",
    color:"#fff",
    borderRadius:30,
    paddingHorizontal:20,
    height:55,
  },

  sendButton:{
    width:55,
    height:55,
    borderRadius:30,
    backgroundColor:"#2563EB",
    justifyContent:"center",
    alignItems:"center",
    marginLeft:10,
  },

});