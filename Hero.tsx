"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-8 md:px-24">
      <div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6 }} className="text-5xl md:text-7xl font-light leading-tight">
          KRUNAL <br /> CHAUHAN
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 0.8, duration: 1.2 }} className="mt-6 text-sm md:text-base tracking-widest">
          Content Creator · AI Prompt Maker · Graphic Designer
        </motion.p>
      </div>
    </section>
  );
}
