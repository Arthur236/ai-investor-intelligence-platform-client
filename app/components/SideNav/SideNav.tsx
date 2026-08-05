import { AppstoreOutlined, InboxOutlined } from "@ant-design/icons";
import { Layout, Menu, Upload, type MenuProps, type UploadProps } from "antd";

import { useThemeMode } from "../../theme-mode";
import { PanelToggleIcon } from "../PanelToggleIcon/PanelToggleIcon";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";

const { Sider } = Layout;
const { Dragger } = Upload;

const navItems: MenuProps["items"] = [
  { key: "overview", icon: <AppstoreOutlined />, label: "Overview" },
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
  const { mode } = useThemeMode();

  return (
    <Sider
      theme={mode}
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
        theme={mode}
        mode="inline"
        selectedKeys={["overview"]}
        items={navItems}
      />

      <div className="dashboard-sider__footer">
        <ThemeToggle collapsed={collapsed} />
      </div>
    </Sider>
  );
}
