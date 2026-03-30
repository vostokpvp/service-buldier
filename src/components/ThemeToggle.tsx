import { motion } from "framer-motion";
import { MoonStar, SunMedium } from "lucide-react";
import { useThemeMode } from "@/hooks/useThemeMode";

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle = ({ className = "" }: ThemeToggleProps) => {
  const { theme, toggleTheme } = useThemeMode();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        toggleTheme({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }}
      className={`theme-toggle group inline-flex items-center gap-3 rounded-full border border-border/70 bg-card/85 px-3 py-2 shadow-card backdrop-blur-xl transition-colors ${className}`}
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
        {isLight ? "Light" : "Dark"}
      </span>
      <span className="theme-toggle-track relative flex h-9 w-[78px] items-center rounded-full border border-border/60 bg-secondary/80 px-1">
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
          className="absolute left-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow"
          animate={{ x: isLight ? 42 : 0 }}
        >
          {isLight ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
        </motion.span>
        <span className="flex w-full items-center justify-between px-1 text-muted-foreground">
          <SunMedium className="h-4 w-4 opacity-70" />
          <MoonStar className="h-4 w-4 opacity-70" />
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
