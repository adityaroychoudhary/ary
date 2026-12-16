"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useGlimm } from "glimm/next";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { sweep } = useGlimm();
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = () => {
    const nextTheme = isDark ? "light" : "dark";
    void sweep(() => setTheme(nextTheme));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="cursor-pointer border-0 bg-transparent p-0 text-inherit transition-colors hover:text-(--sd) underline decoration-dashed underline-offset-[1.5px]"
    >
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
