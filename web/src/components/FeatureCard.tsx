import { type ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  bare?: boolean;
}

export function FeatureCard({
  icon,
  title,
  description,
  bare = false,
}: FeatureCardProps) {
  return (
    <div className={`flex flex-col gap-4 ${bare ? "" : "card p-8"}`}>
      <div className="text-accent">{icon}</div>
      <h3 className="text-lg text-text-primary">{title}</h3>
      <p className="text-sm leading-relaxed text-text-secondary">{description}</p>
    </div>
  );
}
