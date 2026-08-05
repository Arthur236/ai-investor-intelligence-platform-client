import { Layout, theme as antdTheme } from "antd";
import { useState, type CSSProperties } from "react";

import { AiAnalystRail } from "../AiAnalystRail/AiAnalystRail";
import { SideNav } from "../SideNav/SideNav";
import { KpiComparisonGrid } from "../KpiComparisonGrid/KpiComparisonGrid";
import { MarketTicker } from "../MarketTicker/MarketTicker";
import { QualitativeDeepDive } from "../QualitativeDeepDive/QualitativeDeepDive";

import "./dashboard.css";

const { Content } = Layout;

export function Dashboard() {
  const [sideNavCollapsed, setSideNavCollapsed] = useState(false);
  const { token } = antdTheme.useToken();

  const cssVars = {
    "--dash-text": token.colorText,
    "--dash-accent": token.colorPrimary,
    "--dash-accent-soft": token.colorPrimaryBg,
    "--dash-good": token.colorSuccess,
    "--dash-warn": token.colorWarning,
    "--dash-critical": token.colorError,
    "--dash-border": token.colorBorder,
    "--dash-border-soft": token.colorBorderSecondary,
    "--dash-text-faint": token.colorTextTertiary,
  } as CSSProperties;

  return (
    <Layout className="dashboard-shell" style={cssVars}>
      <SideNav collapsed={sideNavCollapsed} onCollapse={setSideNavCollapsed} />
      <Layout className="dashboard-main">
        <MarketTicker />
        <Content className="dashboard-content">
          <div className="dashboard-content__header">
            <h2>KPI comparison</h2>
            <div className="dashboard-content__sub">
              3 companies · FY2024 filings ingested · figures in $ millions
            </div>
          </div>
          <KpiComparisonGrid />
          <QualitativeDeepDive />
        </Content>
      </Layout>
      <AiAnalystRail />
    </Layout>
  );
}
