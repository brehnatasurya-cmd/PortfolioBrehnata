import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

type NeonCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  accent?: "blue" | "purple" | "green";
  phase?: number;
};

export function NeonCard({ children, accent = "blue", phase = 0, className = "", style, ...props }: NeonCardProps) {
  const cardStyle = {
    "--card-accent": `var(--neon-${accent})`,
    "--spin-phase": `${phase * -0.8}s`,
    ...style,
  } as CSSProperties;

  return (
    <div className={`neon-card ${className}`} style={cardStyle} {...props}>
      <div className="neon-card__content">{children}</div>
    </div>
  );
}
