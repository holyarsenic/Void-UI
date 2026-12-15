"use client";

import { motion } from "motion/react";
import Logo from "@/assets/Logo/Logo";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import WorkFlow from "@/components/ui/WorkFlow";
import Link from "next/link";

const ShowCase = () => {
  return (
    <section className="relative h-auto w-full flex items-center justify-center overflow-hidden bg-[#050505] text-white" id="showcase">

     <div className="relative flex w-full max-w-[1600px] items-center overflow-hidden bg-background px-6 py-8 lg:py-16 lg:px-20">
      <div className="absolute inset-0">
        <Logo className="absolute inset-0 h-full w-full rotate-180 text-foreground/5" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px]">

        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10 w-full lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2"
          >
            <h2 className="font-theme text-2xl font-bold text-white lg:text-5xl">
              From prompt to interface in seconds
            </h2>

            <p className="mt-4 max-w-xl text-sm text-white/40 md:text-base">
              Describe what you imagine. Watch AI interpret your design system and
              deliver production-ready, accessible components effortlessly.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2"
          >
            <WorkFlow />
          </motion.div>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full overflow-hidden rounded-2xl border-2 border-white/50 bg-white/10 shadow-2xl shadow-black/30"
          >
            <video
              className="block h-auto w-full object-cover cursor-pointer"
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
              onMouseLeave={(e) => e.currentTarget.pause()}
              onClick={(e) => {
                e.currentTarget.muted = !e.currentTarget.muted;
                if (e.currentTarget.paused) {
                  e.currentTarget.play().catch(() => {});
                }
              }}
            >
              <source src="/Void-UI-Film.mp4" type="video/mp4" />
            </video>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center items-center md:items-start text-center md:text-left"
          >

            <span className="text-sm font-heading text-foreground">
              Enroll Now
            </span>

            <h3 className="mt-1 md:mt-4 max-w-2xl font-theme text-2xl font-bold text-white lg:text-5xl">
              Bring your ideas to life
            </h3>

            <p className="mt-4 max-w-xl text-sm text-white/40 lg:text-base">
              Start with a simple prompt and create beautiful, production-ready interfaces with AI. Void UI transforms your ideas into modern, animated UI components that you can edit live, preview in real time, save to your project, and integrate without starting from scratch.
            </p>

            <Link href="/dashboard">
              <InteractiveHoverButton className="mt-5 lg:mt-10 w-fit items-center justify-center">
               Get Started
              </InteractiveHoverButton>
            </Link>
    
          </motion.div>
        </div>
      </div>
     </div>
    </section>
  );
};

export default ShowCase;
