export const getGroqResponse = async (userMessage: string) => {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
    });
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json();
    return data.reply || "";
  } catch (error) {
    console.error("Chat error:", error);
    return "Sorry, there is a problem with the connection right now.";
  }
};
