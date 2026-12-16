import type { CSSProperties, ElementType, ReactNode } from "react";

export const sectionOrder = (n: number) => ({ "--s": n }) as CSSProperties;

type RevealProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
}: RevealProps) {
  return (
    <Tag className={className}>{children}</Tag>
  );
}
