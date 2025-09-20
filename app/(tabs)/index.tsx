import React, { useState } from "react";
import { View, TextInput, Button, Text, ScrollView, StyleSheet } from "react-native";
import { sendMessage } from "../../src/api"; // adjust path if needed

export default function ChatScreen() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ from: string; text: string }[]>([]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { from: "You", text: input }]);

    try {
     const response = await sendMessage(input);
setMessages([...messages, { from: "bot", text: response.reply }]);

    } catch (err) {
      setMessages((prev) => [...prev, { from: "Bot", text: "⚠️ Error connecting to server" }]);
    }

    setInput("");
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.chatBox}>
        {messages.map((msg, idx) => (
          <Text key={idx} style={msg.from === "You" ? styles.user : styles.bot}>
            {msg.from}: {msg.text}
          </Text>
        ))}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
        />
        <Button title="Send" onPress={handleSend} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  chatBox: { flex: 1, marginBottom: 10 },
  inputRow: { flexDirection: "row", alignItems: "center" },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 8, marginRight: 10, borderRadius: 5 },
  user: { alignSelf: "flex-end", backgroundColor: "#DCF8C6", padding: 8, marginVertical: 4, borderRadius: 5 },
  bot: { alignSelf: "flex-start", backgroundColor: "#EEE", padding: 8, marginVertical: 4, borderRadius: 5 },
});
