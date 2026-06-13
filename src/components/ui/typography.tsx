import * as React from "react";
import { cn } from "@/lib/utils";

interface TypographyProps extends React.HTMLAttributes<HTMLHeadingElement | HTMLParagraphElement> {
  variant?: "h1" | "h2" | "h3" | "h4" | "p" | "caption" | "label";
}

const Typography = React.forwardRef<HTMLHeadingElement | HTMLParagraphElement, TypographyProps>(
  ({ className, variant = "p", ...props }, ref) => {
    const variants = {
      h1: "text-4xl md:text-5xl font-serif font-bold leading-tight",
      h2: "text-3xl md:text-4xl font-serif font-semibold leading-snug",
      h3: "text-2xl md:text-3xl font-serif font-semibold",
      h4: "text-xl md:text-2xl font-serif font-medium",
      p: "text-base md:text-lg font-sans leading-relaxed",
      caption: "text-sm font-sans text-slate/70",
      label: "text-xs font-sans font-bold uppercase tracking-wider text-slate/50",
    };

    const Component = variant.startsWith("h") ? (variant as any) : "p";

    return (
      <Component
        ref={ref as any}
        className={cn(variants[variant as keyof typeof variants], className)}
        {...props}
      />
    );
  }
);
Typography.displayName = "Typography";

export { Typography };
