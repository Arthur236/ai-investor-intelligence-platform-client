import Lottie from "lottie-react";

import { useThemeMode } from "../../theme-mode";
import moonAnimation from "../../assets/lottie/moon.json";
import sunAnimation from "../../assets/lottie/sun.json";

interface ThemeToggleProps {
  collapsed: boolean;
}

export function ThemeToggle({ collapsed }: ThemeToggleProps) {
  const { mode, toggleMode } = useThemeMode();
  const isLight = mode === "light";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleMode}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={isLight}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb" data-mode={mode}>
          <Lottie
            animationData={sunAnimation}
            loop
            className={`theme-toggle__icon theme-toggle__icon--sun${
              isLight ? " is-active" : ""
            }`}
          />
          <Lottie
            animationData={moonAnimation}
            loop
            className={`theme-toggle__icon theme-toggle__icon--moon${
              isLight ? "" : " is-active"
            }`}
          />
        </span>
      </span>
      {!collapsed && (
        <span className="theme-toggle__label">
          {isLight ? "Light" : "Dark"} theme
        </span>
      )}
    </button>
  );
}
