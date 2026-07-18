const SESSION_ID = crypto.randomUUID();

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

interface ChatResponse {
  response: string;
}

export async function sendMessage(
  message: string
): Promise<ChatResponse> {
  try {
    const response = await fetch(`${API_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        session_id: SESSION_ID,
        message,
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Server Error: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error("Chat API Error:", error);

    return {
      response:
        "❌ Unable to connect to the backend server.",
    };
  }
}