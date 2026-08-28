import type { ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
}

export function FadeInSection({ children, className = "" }: FadeInSectionProps) {
  const [ref, isInView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`fade-in-section ${isInView ? "fade-in-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
