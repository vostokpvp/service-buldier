import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getStorageItem, setStorageItem, STORAGE_KEYS } from "@/lib/storage";

export type ThemeMode = "dark" | "light";

interface ThemeBurstDrop {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

interface ThemeBurst {
  id: number;
  x: number;
  y: number;
  diameter: number;
  theme: ThemeMode;
  drops: ThemeBurstDrop[];
}

interface ThemeModeContextValue {
  theme: ThemeMode;
  toggleTheme: (origin?: { x: number; y: number }) => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

function getPreferredTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "dark";
  }

  const storedTheme = getStorageItem<ThemeMode | null>(STORAGE_KEYS.theme, null);
  if (storedTheme === "dark" || storedTheme === "light") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function buildDrops(): ThemeBurstDrop[] {
  return Array.from({ length: 12 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 12;
    const distance = 72 + (index % 4) * 28;

    return {
      id: index,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: 10 + (index % 3) * 5,
      delay: index * 0.03,
      duration: 0.55 + (index % 4) * 0.08,
    };
  });
}

function ThemeTransitionLayer({ burst }: { burst: ThemeBurst | null }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      <AnimatePresence>
        {burst && (
          <>
            <motion.div
              key={`theme-burst-${burst.id}`}
              className="absolute rounded-full theme-burst-ring"
              style={{
                left: burst.x - burst.diameter / 2,
                top: burst.y - burst.diameter / 2,
                width: burst.diameter,
                height: burst.diameter,
                background:
                  burst.theme === "light"
                    ? "radial-gradient(circle, rgba(255, 252, 247, 0.98) 0%, rgba(247, 237, 226, 0.72) 58%, rgba(247, 237, 226, 0.02) 100%)"
                    : "radial-gradient(circle, rgba(19, 24, 38, 0.98) 0%, rgba(10, 15, 27, 0.72) 58%, rgba(10, 15, 27, 0.02) 100%)",
              }}
              initial={{ scale: 0.02, opacity: 0.98 }}
              animate={{ scale: 1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
            />

            {burst.drops.map((drop) => (
              <motion.span
                key={`drop-${burst.id}-${drop.id}`}
                className="absolute rounded-full"
                style={{
                  left: burst.x - drop.size / 2,
                  top: burst.y - drop.size / 2,
                  width: drop.size,
                  height: drop.size,
                  background:
                    burst.theme === "light"
                      ? "rgba(255, 240, 220, 0.75)"
                      : "rgba(255, 141, 105, 0.34)",
                  boxShadow:
                    burst.theme === "light"
                      ? "0 0 24px rgba(255, 214, 179, 0.42)"
                      : "0 0 24px rgba(255, 133, 98, 0.32)",
                }}
                initial={{ opacity: 0.9, scale: 0.4 }}
                animate={{
                  opacity: [0.9, 0.72, 0],
                  scale: [0.4, 1, 1.08],
                  x: drop.x,
                  y: drop.y,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: drop.duration,
                  delay: drop.delay,
                  ease: "easeOut",
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ThemeModeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<ThemeMode>(getPreferredTheme);
  const [burst, setBurst] = useState<ThemeBurst | null>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    setStorageItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  const value = useMemo<ThemeModeContextValue>(
    () => ({
      theme,
      toggleTheme: (origin) => {
        const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
        const reduceMotion =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!origin || reduceMotion) {
          setTheme(nextTheme);
          return;
        }

        const horizontal = Math.max(origin.x, window.innerWidth - origin.x);
        const vertical = Math.max(origin.y, window.innerHeight - origin.y);
        const diameter = Math.hypot(horizontal, vertical) * 2.25;

        setBurst({
          id: Date.now(),
          x: origin.x,
          y: origin.y,
          diameter,
          theme: nextTheme,
          drops: buildDrops(),
        });

        requestAnimationFrame(() => {
          setTheme(nextTheme);
        });

        window.setTimeout(() => setBurst(null), 900);
      },
    }),
    [theme]
  );

  return (
    <ThemeModeContext.Provider value={value}>
      {children}
      <ThemeTransitionLayer burst={burst} />
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext);

  if (!context) {
    throw new Error("useThemeMode must be used inside ThemeModeProvider.");
  }

  return context;
}
