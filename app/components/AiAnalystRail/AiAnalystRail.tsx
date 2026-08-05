import { RobotOutlined, SendOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Input, Layout } from "antd";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { chatThread, type ChatMessage } from "../../mocks/data";
import { PanelToggleIcon } from "../PanelToggleIcon/PanelToggleIcon";

const { Sider } = Layout;

const DEFAULT_WIDTH = 320;
const MIN_WIDTH = 280;
const MAX_WIDTH = 560;

export function AiAnalystRail() {
  const [collapsed, setCollapsed] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(chatThread);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const [resizing, setResizing] = useState(false);
  const draggingRef = useRef(false);

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      if (!draggingRef.current) return;
      const next = window.innerWidth - e.clientX;
      setWidth(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, next)));
    }
    function onMouseUp() {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setResizing(false);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  function startResize(e: React.MouseEvent) {
    e.preventDefault();
    draggingRef.current = true;
    setResizing(true);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  }

  const FALLBACK_TEXT = "Sorry, I couldn't reach the analyst service. Please try again.";

  function appendToLastMessage(token: string) {
    setMessages((prev) => {
      const next = [...prev];
      const last = next[next.length - 1];
      next[next.length - 1] = { ...last, text: last.text + token };
      return next;
    });
  }

  function replaceLastMessage(text: string) {
    setMessages((prev) => {
      const next = [...prev];
      next[next.length - 1] = { role: "assistant", text };
      return next;
    });
  }

  async function sendDraft() {
    const text = draft.trim();
    if (!text || pending) return;
    setMessages((prev) => [...prev, { role: "user", text }, { role: "assistant", text: "" }]);
    setDraft("");
    setPending(true);

    let gotAnyToken = false;

    try {
      const res = await fetch("/api/chat/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      if (!res.ok || !res.body) {
        throw new Error("Stream request failed");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";
        for (const event of events) {
          const line = event.trim();
          if (!line.startsWith("data:")) continue;
          const data = line.slice(5).trim();
          if (data === "[DONE]") continue;
          try {
            const parsed = JSON.parse(data);
            if (typeof parsed.token === "string" && parsed.token) {
              gotAnyToken = true;
              appendToLastMessage(parsed.token);
            }
          } catch {
            // ignore malformed SSE chunk
          }
        }
      }

      if (!gotAnyToken) {
        replaceLastMessage(FALLBACK_TEXT);
      }
    } catch {
      replaceLastMessage(FALLBACK_TEXT);
    } finally {
      setPending(false);
    }
  }

  return (
    <Sider
      theme="light"
      width={width}
      collapsedWidth={58}
      collapsed={collapsed}
      collapsible
      trigger={null}
      className={`ai-rail${resizing ? " is-resizing" : ""}`}
    >
      {!collapsed && (
        <div
          className="ai-rail__resize-handle"
          onMouseDown={startResize}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize AI Analyst panel"
        />
      )}
      <div className="ai-rail__head">
        <div className="ai-rail__mark">
          <RobotOutlined />
        </div>
        {!collapsed && (
          <div className="ai-rail__head-text">
            <h4>AI Analyst</h4>
            <p>Ask about your ingested reports</p>
          </div>
        )}
        <button
          type="button"
          className="ai-rail__collapse-btn panel-toggle-btn"
          aria-label={collapsed ? "Expand AI Analyst" : "Collapse AI Analyst"}
          onClick={() => setCollapsed((c) => !c)}
        >
          <PanelToggleIcon />
        </button>
      </div>

      {!collapsed && (
        <>
          <div className="ai-rail__thread">
            {messages.map((message, i) => {
              const isPendingReply =
                pending &&
                i === messages.length - 1 &&
                message.role === "assistant" &&
                message.text === "";
              return (
                <div className={`ai-rail__message is-${message.role}`} key={i}>
                  <Avatar
                    size={24}
                    className="ai-rail__avatar"
                    icon={
                      message.role === "assistant" ? (
                        <RobotOutlined />
                      ) : (
                        <UserOutlined />
                      )
                    }
                  />
                  <div
                    className={`ai-rail__bubble${isPendingReply ? " ai-rail__bubble--typing" : ""}`}
                  >
                    {isPendingReply ? (
                      <>
                        <span className="ai-rail__typing-dot" />
                        <span className="ai-rail__typing-dot" />
                        <span className="ai-rail__typing-dot" />
                      </>
                    ) : (
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.text}</ReactMarkdown>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="ai-rail__composer">
            <Input
              placeholder="Ask about revenue, risk, growth…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onPressEnter={sendDraft}
              variant="filled"
              disabled={pending}
            />
            <button
              type="button"
              className="ai-rail__send-btn"
              aria-label="Send message"
              onClick={sendDraft}
              disabled={pending}
            >
              <SendOutlined />
            </button>
          </div>
        </>
      )}
    </Sider>
  );
}
