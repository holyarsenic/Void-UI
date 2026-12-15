"use client";

import { motion } from "motion/react";
import { WandSparkles, Orbit, Hammer, SlidersHorizontal, LucideIcon} from "lucide-react";

import BlackHole from "@/assets/Icons/blackhole";

interface Feature {
  count: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    count: 1,
    icon: WandSparkles,
    title: "Prompt to UI",
    description:
      "Turn your ideas into polished React and Tailwind components with a simple prompt.",
  },
  {
    count: 2,
    icon: Orbit,
    title: "Motion Built In",
    description:
      "Add smooth transitions and interactions with Framer Motion, ready to customize.",
  },
  {
    count: 3,
    icon: Hammer,
    title: "Ready to Ship",
    description:
      "Generate clean, responsive components built for real products, not just prototypes.",
  },
  {
    count: 4,
    icon: SlidersHorizontal,
    title: "Fully Yours",
    description:
      "Edit the generated code directly with real-time live preview, save your changes, and customize everything to match your product.",
  },
];

const Feature = () => {
  return (
    <section className="relative h-auto w-full flex items-center justify-center overflow-hidden bg-[#050505] text-white" id="features">
      <div className="relative w-full max-w-[1600px] overflow-hidden bg-background px-6 py-8 lg:py-16 lg:px-20">

        <div className="relative mb-12 flex w-full flex-col gap-6 lg:mb-25 lg:flex-row lg:justify-between">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full lg:w-1/2"
          >
            <h2 className="text-2xl font-theme font-bold text-foreground md:text-5xl lg:text-5xl">
              Stop building the same UI twice
            </h2>

            <p className="mt-5 max-w-xl text-sm text-white/40 md:text-base sm:leading-7">
              Skip the repetitive work of designing layouts, writing
              boilerplate, and fine-tuning animations. Void UI gives you a
              faster way to turn ideas into reusable components, so you can
              focus on building your product instead of rebuilding its
              interface.
            </p>
          </motion.div>

          <div className="absolute right-[-5%] top-1/2 hidden h-120 w-[55%] -translate-y-1/2 lg:block xl:right-0">
            <BlackHole className="h-full w-full text-foreground/10 lg:text-foreground/80" />
          </div>
        </div>

        <p className="mb-3 text-base font-theme text-foreground md:text-lg">
          Why Void UI?
        </p>

        <div className="grid overflow-hidden border md:border-4 border-foreground/50 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, ind) => (
            <motion.div
              key={feature.count}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: ind * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className={`group border-2 border-foreground/50 p-4 transition-colors ${ind % 2 === 0 ? "bg-background" : "bg-foreground/20"} duration-300 md:p-6 lg:p-7`}>
              <div className="flex items-center justify-between">
                <feature.icon className="size-5 text-foreground/50" />

                <span className="h-1.5 w-1.5 rounded-full bg-foreground/20 transition-all duration-300 group-hover:scale-200 group-hover:bg-foreground" />
              </div>

              <h3 className="mt-6 md:mt-8 text-lg font-medium sm:leading-tight text-foreground md:text-xl">
                {feature.title}
              </h3>

              <p className="mt-2 md:mt-3 text-sm leading-[1.6] text-foreground/45">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feature;