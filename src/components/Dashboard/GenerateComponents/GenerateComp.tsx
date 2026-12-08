"use client";

import { useState, useEffect } from "react";
import Logo from "@/assets/Logo/Logo";
import { ArrowUp } from "lucide-react";
import { Button } from "../../ui/button";
import { useSession } from "next-auth/react";
import TextareaAutosize from "react-textarea-autosize";
import { useRouter } from "next/navigation";
import GenerateCompLoader from "@/components/Loading/GenerateCompLoader"
import { toast } from "sonner";
import { HashLoader } from "react-spinners";

const GenerateComp = () => {
  const [value, setValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const { data, status } = useSession();
  const user = data?.user;

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  if(status === "loading") {
    return <GenerateCompLoader />
  }

  const handleSubmit = async () => {
    if (!value.trim()) return;

    setIsSubmitting(true);
    let createdProjectId: number | null = null;

    try {

      //creating project
      const projectRes = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value.trim().slice(0, 50)
        }),
      });

      const projectData = await projectRes.json();

      if (!projectRes.ok) {
        toast.error(projectData.error || "Failed to create project");
        return;
      }

      const projectId = Number(projectData.data.id);
      createdProjectId = projectId;

      //generate comp
      const generateRes = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          prompt: value.trim(),
        }),
      });

      const generateData = await generateRes.json();

      if (!generateRes.ok) {
        await fetch(`/api/projects/${projectId}`, { method: "DELETE" }).catch(() => {});
        toast.error(generateData.error || "Generation failed");
        return;
      }
      
      setValue("");
      router.push(`/dashboard/projects/generate/${projectId}`);

    } catch (error) {
      if (createdProjectId) {
        await fetch(`/api/projects/${createdProjectId}`, { method: "DELETE" }).catch(() => {});
      }
      console.error("Generation error:", error);
      toast.error("Generation failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative h-full w-full flex flex-col gap-5 items-center overflow-hidden bg-background text-white">

        <h2 className="font-theme text-base md:text-2xl text-foreground/60 text-center">
          {user?.name?.split(" ")[0] || "Creator"}&apos;s — What&apos;s the next move?
        </h2>
        <div className="w-full max-w-2xl">
          <div className="group relative overflow-hidden rounded-xl md:rounded-3xl border-2 border-foreground/40 bg-background/30 focus-within:border-foreground/70 transition-colors duration-50 ease-in-out pb-14">

            <TextareaAutosize
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Describe what you want to build..."
              minRows={3}
              maxRows={8}
              className="w-full resize-none bg-transparent px-5 pt-5 text-sm text-white placeholder:text-white/40 outline-none"/>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-white/50 transition hover:text-white">
                  <Logo className="h-5 w-5"/>
              </div>

              <Button
                variant={"default"}
                onClick={handleSubmit}
                disabled={!value.trim() || isSubmitting}
                aria-label="Generate component"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black transition-all hover:scale-105 disabled:opacity-30">

                {isSubmitting ? (
                  <HashLoader size={15} color="#000000" />
                ) : (
                  <ArrowUp size={18} strokeWidth={2.5} />
                )}
              </Button>
            </div>
          </div>

          <p className="hidden lg:block mt-3 text-center text-xs text-white/40">
            Press Enter to send · Shift + Enter for a new line
          </p>
        </div>
    </section>
  );
};

export default GenerateComp;