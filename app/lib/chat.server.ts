import { API_URL } from "./api-url.server";

export interface ChatRequest {
  message: string;
  company?: string | null;
  year?: string | null;
}

export interface ChatReply {
  answer: string;
}

export async function sendChatMessage(input: ChatRequest): Promise<ChatReply> {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${API_URL}/api/chat: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as ChatReply;
}
