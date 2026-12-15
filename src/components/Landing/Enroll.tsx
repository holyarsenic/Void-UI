"use client";

import { motion } from "motion/react";
import { Button } from "../ui/button";
import Logo from "@/assets/Logo/Logo";
import Link from "next/link";

const Enroll = () => {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden border-t border-white/20 bg-background px-6 py-6 lg:px-25 lg:py-15">
      <div className="flex h-100 max-w-[1600px] md:h-115 w-full items-center justify-between bg-gray-500/10 px-8 sm:px-12 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h1 className="text-3xl font-theme text-white sm:text-5xl md:text-6xl">
            Ready to build something amazing?
          </h1>

          <p className="mt-5 text-base font-heading text-white/50">
            Start building with Void UI today to create modern, animated, and interactive websites that feel unique and stand out.
          </p>

          <Link href="/dashboard">
            <Button className="mt-7 px-6 py-5">
              Explore Void UI
            </Button>
          </Link>
        </motion.div>

        <div className="hidden lg:block mr-15">
          <Logo />
        </div>
      </div>
    </div>
  );
};

export default Enroll;
