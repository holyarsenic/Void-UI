"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import Logo from "@/assets/Logo/Logo";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import WorkFlow from "@/components/ui/WorkFlow";
import Link from "next/link";

const ShowCase = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <section className="relative h-auto w-full flex items-center justify-center overflow-hidden bg-[#050505] text-white" id="showcase">

     <div className="relative flex w-full max-w-[1600px] items-center overflow-hidden bg-background px-6 py-8 lg:py-16 lg:px-20">
      <div className="absolute inset-0">
        <Logo className="absolute inset-0 h-full w-full rotate-180 text-foreground/5" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px]">

        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10 w-full lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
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
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <WorkFlow />
          </motion.div>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={togglePlay}
            className="group relative w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-white/50 bg-white/10 shadow-2xl shadow-black/30"
          >
            <video
              ref={videoRef}
              className="block h-auto w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src="/Void-UI.mp4" type="video/mp4" />
            </video>

            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition hover:bg-black/90 cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-white" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="flex h-8 items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 text-xs font-theme text-white backdrop-blur-md transition hover:bg-black/90 cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Sound</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Mute</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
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
