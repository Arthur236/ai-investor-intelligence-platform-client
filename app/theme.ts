import { theme as antdTheme, type ThemeConfig } from "antd";

export type ThemeMode = "dark" | "light";

/**
 * "Signal" — dark analyst-terminal theme. Values match the approved dashboard
 * concept (see docs/JOURNAL.md): validated for contrast/CVD separation against
 * the #0b1220 surface before being chosen.
 */
export const darkTheme: ThemeConfig = {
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

/**
 * "Horizon" — light executive-briefing theme, the counterpart concept
 * reviewed alongside "Signal" (see docs/JOURNAL.md, 2026-08-05 entry).
 * colorPrimary/colorWarning are darkened versions of Signal's accent/warning
 * to hold AA contrast against a white surface.
 */
export const lightTheme: ThemeConfig = {
  algorithm: antdTheme.defaultAlgorithm,
  token: {
    fontFamily: "'Nunito', sans-serif",
    colorPrimary: "#2f6fe0",
    colorSuccess: "#178a63",
    colorWarning: "#a15d00",
    colorError: "#d5414c",
    colorInfo: "#2f6fe0",
    colorBgBase: "#f4f6fb",
    colorBgContainer: "#ffffff",
    colorBgElevated: "#ffffff",
    colorBgLayout: "#eef1f8",
    colorBorder: "#dbe2ef",
    colorBorderSecondary: "#e8ecf5",
    colorTextBase: "#16213a",
    borderRadius: 8,
  },
  components: {
    Layout: {
      siderBg: "#ffffff",
      lightSiderBg: "#ffffff",
      headerBg: "#ffffff",
      bodyBg: "#eef1f8",
    },
    Menu: {
      itemBg: "#ffffff",
      itemSelectedBg: "rgba(47,111,224,0.1)",
      itemColor: "#4b5876",
      itemSelectedColor: "#2f6fe0",
      itemHoverBg: "rgba(15,23,42,0.045)",
    },
    Card: {
      colorBgContainer: "#ffffff",
      borderRadiusLG: 10,
    },
  },
};

export const themes: Record<ThemeMode, ThemeConfig> = {
  dark: darkTheme,
  light: lightTheme,
};
