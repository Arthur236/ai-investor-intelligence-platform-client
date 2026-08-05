import type { Route } from "./+types/chat.stream";
import { streamChatMessage } from "../lib/chat.server";

export async function action({ request }: Route.ActionArgs) {
  const body = await request.json();
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message) {
    return Response.json({ error: "Message is required" }, { status: 400 });
  }

  try {
    const upstream = await streamChatMessage({
      message,
      company: typeof body?.company === "string" ? body.company : null,
      year: typeof body?.year === "string" ? body.year : null,
    });
    return new Response(upstream.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Chat request failed" }, { status: 502 });
  }
}
