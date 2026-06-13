"use client";

import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/shared/navbar";
import { Typography } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { AuraDepth } from "@/storage/design-patterns/components/AuraDepth";
import { motion } from "framer-motion";
import { PHYSICS } from "@/storage/design-patterns/easing-profiles/physics";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { 
        type: "spring", 
        stiffness: PHYSICS.FLOW.stiffness, 
        damping: 25 
      }
    },
  };

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden">
      <AuraDepth />
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32">
          <div className="container mx-auto px-4">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-4xl mx-auto text-center space-y-8"
            >
              <motion.div variants={itemVariants}>
                <Typography variant="label" className="animate-pulse text-saffron">
                  Where Ancient Wisdom Meets Modern Science
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography variant="h1" className="text-5xl md:text-7xl">
                  Reclaim Your Natural Rhythm
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography variant="p" className="text-xl text-slate/70 max-w-2xl mx-auto">
                  Vedicwise channels the timeless principles of the Vedas through the lens of modern neuroscience to help you achieve peak resilience.
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button size="lg" magnetic className="w-full sm:w-auto">
                  Start Your 7-Day Challenge
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Explore the Science
                </Button>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full h-full opacity-20">
             <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-saffron blur-[120px]" />
             <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-sage blur-[120px]" />
          </div>
        </section>

        {/* Features / USP Section */}
        <section className="py-20 bg-slate/5">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <Card variant="elevated" parallax className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-saffron/20 flex items-center justify-center text-saffron text-2xl">
                  ✨
                </div>
                <Typography variant="h4">Vedic Wisdom</Typography>
                <Typography variant="p" className="text-sm">
                  Timeless rituals from the Vedas, optimized for the modern pace of life.
                </Typography>
              </Card>

              <Card variant="elevated" parallax className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-sage/20 flex items-center justify-center text-sage text-2xl">
                  🧬
                </div>
                <Typography variant="h4">Science-Backed</Typography>
                <Typography variant="p" className="text-sm">
                  Every practice is mapped to measurable physiological benefits.
                </Typography>
              </Card>

              <Card variant="elevated" parallax className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-sandalwood/20 flex items-center justify-center text-sandalwood text-2xl">
                  📈
                </div>
                <Typography variant="h4">Data Driven</Typography>
                <Typography variant="p" className="text-sm">
                  Track your resilience with personalized biological insights.
                </Typography>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <footer className="py-10 border-t border-slate/10 text-center">
        <Typography variant="caption">
          © 2026 Vedicwise. All rights reserved.
        </Typography>
      </footer>
    </div>
  );
}
