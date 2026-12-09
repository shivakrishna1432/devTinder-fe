import { useEffect, useState } from "react";

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem("devtinder-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("devtinder-theme", theme);
  }, [theme]);

  return (
    <button
      type="button"
      className="grid size-10 cursor-pointer place-items-center rounded-xl border border-[var(--line)] bg-white/80 text-[1.1rem] text-[#6350bd] transition-[background,transform] duration-150 hover:-translate-y-px hover:bg-[#f0edff] dark:bg-[#202a3a] dark:text-[#e2d9ff] dark:hover:bg-[#302b4d]"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
    </button>
  );
};

export default ThemeToggle;
