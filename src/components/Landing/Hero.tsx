"use client";

import { useState } from "react";
import { motion } from "motion/react";
import LightLines from "../ui/light-lines";
import Logo from "@/assets/Logo/Logo";
import { ArrowUp } from "lucide-react";
import { Button } from "../ui/button";
import Navbar from "../ui/Navbar";
import { useRouter } from "next/navigation"; 

const Hero = () => {
  const [value, setValue] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    if (!value.trim()) return;
    setValue("");
    router.push("/dashboard")
  };

  return (
    <section className="relative min-h-dvh w-full overflow-hidden bg-[#050505] text-white">
      <Navbar />
      <div className="absolute inset-0">
        <LightLines />
        <Logo className="absolute inset-0 h-full w-full text-foreground/10" />
      </div>


      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-10 px-6 py-8 lg:px-20 lg:py-10">

        <motion.h2
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-theme text-base md:text-2xl text-foreground/60 text-center"
        >
          Describe your vision. Let the void shape your component.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-2xl"
        >
          <div className="group relative overflow-hidden rounded-xl md:rounded-3xl border border-white/10 bg-background/30 shadow-2xl shadow-black/20 backdrop-blur-xl transition-all duration-200 focus-within:border-background/20 focus-within:bg-background/40 pb-10">

            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="What component should we build?"
              rows={2}
              className="min-h-30 w-full resize-none bg-transparent px-5 pt-5 pb-16 text-sm leading-6 text-white placeholder:text-white/40 outline-none scrollbar-none"/>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-white/50 transition hover:bg-white/10 hover:text-white">
                  <Logo className="h-5 w-5"/>
              </div>

              <Button
                variant={"default"}
                onClick={handleSubmit}
                disabled={!value.trim()}
                aria-label="Generate component"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black transition-all hover:scale-105 disabled:opacity-30">
                <ArrowUp size={18} strokeWidth={2.5} />
              </Button>
            </div>
          </div>

          <p className="hidden lg:block mt-3 text-center text-sm text-white/40">
            Press Enter to send · Shift + Enter for a new line
          </p>
        </motion.div>
      </div>

      <footer className="absolute bottom-0 left-0 z-10 w-full">
        <div className="flex w-full items-center justify-between gap-3 px-6 py-4 md:px-10 lg:px-20">
          <span className="text-xs text-background/40 font-theme">
            VOID UI
          </span>

          <p className="text-center text-xs text-background/40 font-theme">
            AI-powered · From prompt to interface
          </p>

          <span className="text-xs text-background/40 font-theme">
            © 2026
          </span>
        </div>
      </footer>
    </section>
  );
};

export default Hero;