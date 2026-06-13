"use client";

import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/storage/design-patterns/hooks/use-magnetic";

interface NavbarProps {
  className?: string;
}

const NavLink = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const { x, y } = useMagnetic(linkRef, 0.3);

  return (
    <motion.a
      ref={linkRef}
      style={{ x, y }}
      className={cn("text-sm font-medium text-slate/70 hover:text-slate transition-colors cursor-pointer", className)}
    >
      {children}
    </motion.a>
  );
};

// Re-importing motion since I used it in NavLink but didn't have it in the original import
import { motion } from "framer-motion";

const Navbar = ({ className }: NavbarProps) => {
  return (
    <nav className={cn("sticky top-0 z-50 w-full border-b border-slate/10 bg-background/80 backdrop-blur-md", className)}>
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-saffron flex items-center justify-center text-slate font-bold text-sm">
            V
          </div>
          <Typography variant="h4" className="!mb-0 cursor-pointer">
            Vedicwise
          </Typography>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <NavLink>Rituals</NavLink>
          <NavLink>Science</NavLink>
          <NavLink>Community</NavLink>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">Login</Button>
          <Button variant="primary" size="sm" magnetic>Get Started</Button>
        </div>
      </div>
    </nav>
  );
};

export { Navbar };
