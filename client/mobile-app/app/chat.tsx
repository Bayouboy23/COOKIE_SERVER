import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSystem } from "./contexts/SystemContext";
import AvatarDisplay from "./components/AvatarDisplay";   // <-- REAL COOKIE AVATAR LAYER

export default function Chat() {
  const { sendToAI, setSystemThinking } = useSystem();

  const [messages, setMessages] = useState([
    { from: "ai", text: "🍪 Hey, I’m COOKIE — fully online and ready." },
  ]);

  const [input, setInput] = useState("");

  /** UI Animations **/
  const glow = useRef(new Animated.Value(0)).current;
  const lens = useRef(new Animated.Value(0)).current;

  /** Send to AI **/
  async function sendMessage() {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { from:"user", text:input }]);
    const userMsg = input;
    setInput("");

    /** THINKING mode ON — triggers avatar animation */
    setSystemThinking(true);
    startGlow();

    const response = await sendToAI(userMsg);

    stopGlow();
    setSystemThinking(false);
    pulseLens();

    setMessages(prev => [...prev, { from:"ai", text:response.message }]);
  }

  /** Thinking Glow */
  function startGlow() {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glow,{ toValue:1,duration:550,useNativeDriver:false }),
        Animated.timing(glow,{ toValue:0.25,duration:550,useNativeDriver:false }),
      ])
    ).start();
  }

  function stopGlow(){
    glow.stopAnimation();
    glow.setValue(0.35);
  }

  /** Avatar Reaction Pulse */
  function pulseLens(){
    Animated.sequence([
      Animated.timing(lens,{ toValue:1,duration:200,useNativeDriver:false }),
      Animated.timing(lens,{ toValue:0,duration:200,useNativeDriver:false }),
    ]).start();
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >

      {/* COOKIE AVATAR LAYER — 🔥 LIVE PNG ENGINE */}
      <View style={styles.avatarBox}>

        <Animated.View
          style={[
            styles.glowRing,
            { opacity: glow.interpolate({ inputRange:[0,1], outputRange:[0.25,1] }) }
          ]}
        />

        <Animated.View
          style={[
            styles.avatarPulse,
            { transform:[{ scale:lens.interpolate({ inputRange:[0,1], outputRange:[1,1.10] }) }] }
          ]}
        >
          <AvatarDisplay size={165}/> {/* 👈 REAL COOKIE PNG AVATARS ACTIVE */}
        </Animated.View>
      </View>

      {/* Chat messages */}
      <ScrollView style={styles.thread} contentContainerStyle={{ paddingBottom:140 }}>
        {messages.map((m,i)=>(
          <View key={i} style={[styles.msg, m.from==="user"?styles.user:styles.ai]}>
            <Text style={styles.msgText}>{m.text}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Say something…"
          placeholderTextColor="#777"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={{ color:"#fff", fontWeight:"600" }}>Send</Text>
        </TouchableOpacity>
      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:"black" },

  avatarBox:{
    marginTop:40,alignSelf:"center",
    width:220,height:220,justifyContent:"center",alignItems:"center"
  },

  glowRing:{
    position:"absolute",
    width:250,height:250,borderRadius:300,
    backgroundColor:"#3A3AFF"
  },

  avatarPulse:{
    width:170,height:170,borderRadius:200,
    justifyContent:"center",alignItems:"center"
  },

  thread:{ flex:1,paddingHorizontal:22,marginTop:10 },

  msg:{ maxWidth:"80%",padding:12,borderRadius:16,marginBottom:12 },
  user:{ alignSelf:"flex-end",backgroundColor:"#3A3AFF" },
  ai:{ alignSelf:"flex-start",backgroundColor:"#1f1f1f" },

  msgText:{ color:"white",fontSize:16 },

  inputRow:{
    position:"absolute",bottom:20,left:20,right:20,
    backgroundColor:"#111",padding:10,borderRadius:14,
    flexDirection:"row",alignItems:"center"
  },
  input:{ flex:1,color:"white",fontSize:16 },
  sendBtn:{ backgroundColor:"#3A3AFF",paddingHorizontal:18,paddingVertical:10,borderRadius:10 },
});




