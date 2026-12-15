"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

const questions = [
  {
    question: "What is Void UI?",
    answer:
      "Void UI is an AI-powered component generation platform that turns simple prompts into stunning, animated UI components. Describe what you imagine, and watch it come to life.",
  },
  {
    question: "Do I need frontend development experience?",
    answer:
      "Not at all. Just describe what you want in plain language. Void UI handles the heavy lifting and gives you working code that you can customize for your project.",
  },
  {
    question: "What makes Void UI animations special?",
    answer:
      "Void UI uses Framer Motion and Three.js to bring components to life with smooth transitions, interactive effects, and immersive 3D experiences. Every detail is designed to make your interface stand out.",
  },
  {
    question: "Can I preview and edit my generated components?",
    answer:
      "Absolutely. Every component comes with a live preview and an editable code panel. Edit the generated code directly, watch the live preview update in real time, and save your changes whenever you're happy with the result.",
  },
  {
    question: "Can I save and organize my creations?",
    answer:
      "Yes. Your generations and any code edits you save are stored in your workspace so you can revisit them anytime. Organize them into projects, pin your favorites, and keep everything within reach.",
  },
  {
    question: "Can I use Void UI in my own projects?",
    answer:
      "Of course. Get the generated code and make it yours. Customize the styles, animations, and interactions, then bring your components into your own projects. Void UI is open source under the MIT License.",
  },
];

const Questions = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative h-auto w-full flex items-center justify-center overflow-hidden bg-[#050505] text-white">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col px-6 py-16 md:px-10 lg:px-20 lg:py-24">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full lg:w-1/2"
        >
          <p className="mb-4 font-theme text-xs uppercase tracking-[0.3em] text-white/40">
            VOID UI · FAQ
          </p>

          <h1 className="text-2xl font-theme font-bold text-foreground md:text-5xl lg:text-5xl">
            Questions from the void
          </h1>

          <p className="mt-5 max-w-xl text-sm text-white/40 md:text-base sm:leading-7">
            Everything you need to know about Void UI, AI-generated
            components.
          </p>
        </motion.div>
        
        <div className="mt-16 w-full flex gap-10 items-center justify-between lg:mt-20">

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <Image
              src="/ReachLight.png"
              alt="Void UI"
              width={300}
              height={200}
              className="h-full w-100 border-4 rounded-2xl border-white/60"
            />
          </motion.div>

          <div className="border-t border-b border-white">
            {questions.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-white/40"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(index)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-8 py-6 text-left md:py-7">
                    <div className="flex items-center gap-5">
                      <span className="hidden font-mono text-sm text-white/70 sm:block">
                        {String(index + 1)}
                      </span>

                      <span
                        className={`font-theme text-sm transition-colors duration-200 md:text-base ${
                          isOpen
                            ? "text-white"
                            : "text-white/70 group-hover:text-white/80"}`}>
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center border border-white/50 text-white/70 transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 border-white text-white"
                          : "group-hover:border-white/70 group-hover:text-white/80"}`}>
                      <ChevronDown size={15} strokeWidth={1.5} />
                    </span>
                  </button>

                  <div className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[2fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <div className="pb-7 pl-0 pr-12 sm:pl-10 md:pr-20">
                        <p className="max-w-2xl text-sm leading-7 text-white">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 border-t border-white pt-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="font-theme text-xs text-white/80">
              Still have questions?
            </p>

            <p className="font-theme text-xs text-white/80">
              Let the void shape your next component.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Questions;