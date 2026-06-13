"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { PHYSICS } from "@/storage/design-patterns/easing-profiles/physics";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "glass";
  parallax?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", parallax = false, ...props }, ref) => {
    const internalRef = React.useRef<HTMLDivElement>(null);
    const combinedRef = (ref as React.MutableRefObject<HTMLDivElement>) || internalRef;

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useMotionValue(0);
    const rotateY = useMotionValue(0);

    const springX = useSpring(x, { stiffness: PHYSICS.FLOW.stiffness, damping: 25 });
    const springY = useSpring(y, { stiffness: PHYSICS.FLOW.stiffness, damping: 25 });
    const springRotateX = useSpring(rotateX, { stiffness: PHYSICS.FLOW.stiffness, damping: 25 });
    const springRotateY = useSpring(rotateY, { stiffness: PHYSICS.FLOW.stiffness, damping: 25 });

    const handleMouseMove = React.useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (!parallax || !combinedRef.current) return;
        const rect = combinedRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const relX = (e.clientX - centerX) / (rect.width / 2);
        const relY = (e.clientY - centerY) / (rect.height / 2);

        x.set(relX * 10);
        y.set(relY * 10);
        rotateX.set(-relY * 5);
        rotateY.set(relX * 5);
      },
      [parallax, combinedRef, x, y, rotateX, rotateY]
    );

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
      rotateX.set(0);
      rotateY.set(0);
    };

    const variants = {
      default: "bg-white dark:bg-slate/10 border border-slate/10",
      elevated: "bg-white shadow-xl border border-slate/20",
      glass: "bg-white/30 backdrop-blur-md border border-white/20",
    };

    return (
      <motion.div
        ref={combinedRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          x: parallax ? springX : 0,
          y: parallax ? springY : 0,
          rotateX: parallax ? springRotateX : 0,
          rotateY: parallax ? springRotateY : 0,
          perspective: parallax ? 1000 : undefined,
        }}
        className={cn(
          "rounded-[24px] p-6",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

export { Card };
