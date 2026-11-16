import type { CSSProperties, ElementType, ComponentPropsWithoutRef } from "react";

type RevealProps<T extends ElementType> = {
  as?: T;
  /** Animation delay in seconds */
  delay?: number;
} & ComponentPropsWithoutRef<T>;

/** Fades and slides its content in on page load. */
export default function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  className = "",
  style,
  ...props
}: RevealProps<T>) {
  const Tag = as ?? "div";
  return (
    <Tag
      className={`animate-reveal ${className}`}
      style={{ "--d": `${delay}s`, ...style } as CSSProperties}
      {...props}
    />
  );
}
