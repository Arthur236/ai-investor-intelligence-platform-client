import { RobotOutlined, SendOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Input, Layout } from "antd";
import { useState } from "react";

import { chatThread, type ChatMessage } from "../../mocks/data";
import { PanelToggleIcon } from "../PanelToggleIcon/PanelToggleIcon";

const { Sider } = Layout;

export function AiAnalystRail() {
  const [collapsed, setCollapsed] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(chatThread);
  const [draft, setDraft] = useState("");

  function sendDraft() {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setDraft("");
  }

  return (
    <Sider
      theme="light"
      width={320}
      collapsedWidth={58}
      collapsed={collapsed}
      collapsible
      trigger={null}
      className="ai-rail"
    >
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
            {messages.map((message, i) => (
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
                <div className="ai-rail__bubble">{message.text}</div>
              </div>
            ))}
          </div>
          <div className="ai-rail__composer">
            <Input
              placeholder="Ask about revenue, risk, growth…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onPressEnter={sendDraft}
              variant="filled"
            />
            <button
              type="button"
              className="ai-rail__send-btn"
              aria-label="Send message"
              onClick={sendDraft}
            >
              <SendOutlined />
            </button>
          </div>
        </>
      )}
    </Sider>
  );
}
