"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { PHYSICS } from "@/storage/design-patterns/easing-profiles/physics";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "sage";
  size?: "sm" | "md" | "lg" | "icon";
  magnetic?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", magnetic = false, ...props }, ref) => {
    const internalRef = React.useRef<HTMLButtonElement>(null);
    const combinedRef = (ref as React.MutableRefObject<HTMLButtonElement>) || internalRef;

    // Magnetic logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: PHYSICS.TACTILE.stiffness, damping: PHYSICS.TACTILE.damping });
    const springY = useSpring(y, { stiffness: PHYSICS.TACTILE.stiffness, damping: PHYSICS.TACTILE.damping });

    const handleMouseMove = React.useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!magnetic || !combinedRef.current) return;
        const rect = combinedRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);
        const radius = 60;
        if (distance < radius) {
          const pull = (radius - distance) / radius;
          x.set(distanceX * pull * 0.4);
          y.set(distanceY * pull * 0.4);
        } else {
          x.set(0);
          y.set(0);
        }
      },
      [magnetic, combinedRef, x, y]
    );

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    const variants = {
      primary: "bg-saffron text-slate hover:bg-saffron/90 shadow-md",
      secondary: "bg-sandalwood text-white hover:bg-sandalwood/90",
      sage: "bg-sage text-white hover:bg-sage/90",
      outline: "border border-slate text-slate hover:bg-slate/10",
      ghost: "text-slate hover:bg-slate/10",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-4 py-2",
      lg: "h-12 px-8 text-lg",
      icon: "h-10 w-10",
    };

    return (
      <motion.button
        ref={combinedRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={magnetic ? { scale: 1.05 } : { scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        style={{
          x: magnetic ? springX : 0,
          y: magnetic ? springY : 0,
        }}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-colors active:scale-95 disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
