import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("api/chat", "routes/chat.ts"),
  route("api/chat/stream", "routes/chat.stream.ts"),
] satisfies RouteConfig;
