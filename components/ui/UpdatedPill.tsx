"use client";

export function UpdatedPill() {
  return (
    <p className="text-fg">
      Last updated{" "}
      <span className="underline underline-offset-[1.5px] transition-colors hover:text-(--sd)">
        Dec 16, 2026
      </span>
    </p>
  );
}
