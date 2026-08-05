import { theme as antdTheme, type ThemeConfig } from "antd";

/**
 * "Signal" — dark analyst-terminal theme. Values match the approved dashboard
 * concept (see docs/JOURNAL.md): validated for contrast/CVD separation against
 * the #0b1220 surface before being chosen.
 */
export const theme: ThemeConfig = {
  algorithm: antdTheme.darkAlgorithm,
  token: {
    fontFamily: "'Nunito', sans-serif",
    colorPrimary: "#3d8bff",
    colorSuccess: "#17a874",
    colorWarning: "#c98500",
    colorError: "#f0555f",
    colorInfo: "#3d8bff",
    colorBgBase: "#0b1220",
    colorBgContainer: "#131c30",
    colorBgElevated: "#131c30",
    colorBgLayout: "#0b1220",
    colorBorder: "#1e2a45",
    colorBorderSecondary: "#182238",
    colorTextBase: "#edf1f9",
    borderRadius: 8,
  },
  components: {
    Layout: {
      siderBg: "#0d1526",
      headerBg: "#0d1526",
      bodyBg: "#0b1220",
    },
    Menu: {
      darkItemBg: "#0d1526",
      darkItemSelectedBg: "rgba(61,139,255,0.14)",
      darkItemColor: "#93a0be",
      darkItemSelectedColor: "#7db0ff",
      darkItemHoverBg: "rgba(255,255,255,0.045)",
    },
    Card: {
      colorBgContainer: "#131c30",
      borderRadiusLG: 10,
    },
  },
};
