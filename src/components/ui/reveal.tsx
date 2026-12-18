"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reveals children when they enter the viewport. Supports staggered reveals
 * via the `staggerChildren` prop (applied to direct children) and reduced-motion awareness.
 *
 * Content is always visible (no SSR/CSR mismatch). Animation only runs on the client
 * when IntersectionObserver is available and user hasn't disabled motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  once = true,
  staggerChildren,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  /** Milliseconds between each direct child reveal. */
  staggerChildren?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (hasAnimated.current && once) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      // Respect reduced motion: show immediately without animation
      // Use setTimeout to avoid synchronous setState in effect
      setTimeout(() => setAnimate(true), 0);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setAnimate(true);
            hasAnimated.current = true;
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" },
    );

    const el = ref.current;
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, [once]);

  // When animate=false, content is still visible (opacity:1) but transition is disabled
  // This avoids any SSR/CSR mismatch because the initial render is identical
  const revealClass = animate ? "reveal visible" : "reveal";
  const delayClass = delay > 0 ? `reveal-delay-${Math.min(delay / 100, 4)}` : "";
  const staggerClass =
    staggerChildren !== undefined ? `stagger-children-${staggerChildren}` : "";

  return (
    <div
      ref={ref}
      className={
        className
          ? `${revealClass} ${delayClass} ${staggerClass} ${className}`
          : `${revealClass} ${delayClass} ${staggerClass}`
      }
    >
      {children}
    </div>
  );
}

/**
 * Simple wrapper that reveals its children on mount with an entrance fade.
 * Good for hero sections and above-the-fold content.
 */
export function PageEntrance({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className ? `page-enter ${className}` : "page-enter"}>
      {children}
    </div>
  );
}
