import {
  AppstoreOutlined,
  BankOutlined,
  FileTextOutlined,
  InboxOutlined,
  SettingOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { Layout, Menu, Upload, type MenuProps, type UploadProps } from "antd";

import { PanelToggleIcon } from "./PanelToggleIcon";

const { Sider } = Layout;
const { Dragger } = Upload;

const navItems: MenuProps["items"] = [
  { key: "overview", icon: <AppstoreOutlined />, label: "Overview" },
  { key: "reports", icon: <FileTextOutlined />, label: "Reports" },
  { key: "companies", icon: <BankOutlined />, label: "Companies" },
  { key: "insights", icon: <ThunderboltOutlined />, label: "Insights" },
  {
    type: "group",
    label: "Workspace",
    children: [
      { key: "settings", icon: <SettingOutlined />, label: "Settings" },
    ],
  },
];

const draggerProps: UploadProps = {
  name: "file",
  multiple: false,
  accept: ".pdf",
  showUploadList: false,
  beforeUpload: () => false,
};

interface SideNavProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

export function SideNav({ collapsed, onCollapse }: SideNavProps) {
  return (
    <Sider
      theme="dark"
      width={224}
      collapsedWidth={72}
      collapsed={collapsed}
      trigger={null}
      className="dashboard-sider"
    >
      <div className="dashboard-sider__brand">
        <div className="dashboard-sider__mark">AI</div>
        {!collapsed && (
          <div className="dashboard-sider__word">Investor Intel</div>
        )}
        <button
          type="button"
          className="dashboard-sider__toggle panel-toggle-btn"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => onCollapse(!collapsed)}
        >
          <PanelToggleIcon />
        </button>
      </div>

      {!collapsed && (
        <Dragger {...draggerProps} className="dashboard-sider__dragger">
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="dashboard-sider__dragger-title">Ingest report</p>
          <p className="dashboard-sider__dragger-hint">
            Drag &amp; drop or browse PDF
          </p>
        </Dragger>
      )}

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={["overview"]}
        items={navItems}
      />
    </Sider>
  );
}
