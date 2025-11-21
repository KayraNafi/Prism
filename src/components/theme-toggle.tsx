"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="inline-flex items-center justify-center w-9 h-9 border-2 border-foreground rounded-lg bg-card hover:bg-muted transition-all shadow-[2px_2px_0px_0px_var(--color-foreground)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </button>
  );
}

