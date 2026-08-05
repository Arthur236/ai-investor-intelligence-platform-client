import type { Route } from "./+types/chat";
import { sendChatMessage } from "../lib/chat.server";

export async function action({ request }: Route.ActionArgs) {
  const body = await request.json();
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message) {
    return Response.json({ error: "Message is required" }, { status: 400 });
  }

  try {
    const reply = await sendChatMessage({
      message,
      company: typeof body?.company === "string" ? body.company : null,
      year: typeof body?.year === "string" ? body.year : null,
    });
    return Response.json(reply);
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Chat request failed" }, { status: 502 });
  }
}
