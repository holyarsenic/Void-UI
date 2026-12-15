"use client";

import Image from "next/image";
import { Button } from "./button";
import { useRouter } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";

const Navbar = () => {
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const navItems = [
    { name: "Showcase", href: "#showcase" },
    { name: "Doc", href: "/doc" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -14 }}
      animate={{
        opacity: 1,
        y: 0,
        width: scrolled ? "90%" : "100%",
      }}
      transition={{
        opacity: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        width: { type: "spring", stiffness: 220, damping: 28, mass: 0.8 },
      }}
      className={`fixed top-2 md:top-0 left-1/2 -translate-x-1/2 h-15 w-full flex items-center justify-between rounded-2xl text-accent-foreground transition-colors duration-500 ease-out ${
        scrolled ? "bg-background/80 backdrop-blur-md md:bg-transparent md:backdrop-blur-none" : "bg-transparent"
      } px-5 z-20`}
    >
      <div className="flex gap-2 font-theme items-center">
        <Image src="/Logo.svg" alt="Void UI Logo" width={22} height={22} className="text-white w-5 h-auto" />
        <h4>Void UI</h4>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onMouseLeave={() => setHoveredIndex(null)}
        className={`hidden items-center gap-2 md:flex px-4 py-1.5 border-2 rounded-sm transition-all duration-500 ease-out ${
          scrolled
            ? "border-white/40 bg-black/80 backdrop-blur-md shadow-lg shadow-black/30"
            : "border-transparent bg-transparent"
        }`}
      >
        {navItems.map((item, idx) => (
          <a
            key={item.name}
            href={item.href}
            onMouseEnter={() => setHoveredIndex(idx)}
            className="relative px-4 py-1.5 font-theme text-sm text-white/75 transition-colors duration-200 hover:text-white"
          >
            {hoveredIndex === idx && (
              <motion.span
                layoutId="navbar-hover-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-sm bg-white/10"
              />
            )}
            <span className="relative z-10">{item.name}</span>
          </a>
        ))}
      </motion.div>

      <div>
        <Button variant={"default"} onClick={() => router.push("/auth/login")}>
          Log in
        </Button>
      </div>
    </motion.div>
  );
};

export default Navbar;
