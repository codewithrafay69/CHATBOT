import axios from "axios";


type ChatResponse = {
  reply: string;
};


export async function sendMessage(message: string): Promise<ChatResponse> {
  try {
    const res = await axios.post<ChatResponse>(
      "http://192.168.2.104:3000/chat", 
      { message }
    );

    return res.data;
  } catch (error) {
    console.error("Error calling API:", error);
    return { reply: "Sorry, something went wrong. Please try again." };
  }
}
