import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import { sendMessage } from "../api";

type Message = {
  from: "user" | "bot";
  text: string;
};

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { from: "user", text: input }]);

    // Call backend
    const response = await sendMessage(input);

    // Add bot message (✅ fixed)
    setMessages((prev) => [...prev, { from: "bot", text: response.reply }]);

    setInput(""); // clear input
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        renderItem={({ item }) => (
          <Text style={item.from === "user" ? styles.user : styles.bot}>
            {item.text}
          </Text>
        )}
        keyExtractor={(_, index) => index.toString()}
      />

      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Type a message..."
      />

      <Button title="Send" onPress={handleSend} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  user: { alignSelf: "flex-end", backgroundColor: "#d1fcd3", padding: 8, marginVertical: 4, borderRadius: 6 },
  bot: { alignSelf: "flex-start", backgroundColor: "#e1e1e1", padding: 8, marginVertical: 4, borderRadius: 6 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 8, marginVertical: 10, borderRadius: 6 },
});
