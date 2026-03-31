"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-[#090D11] min-h-screen selection:bg-emerald-500/30 selection:text-emerald-200">
      <div ref={containerRef} className="h-[500vh] relative w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          <ScrollyCanvas progress={scrollYProgress} />
          <Overlay progress={scrollYProgress} />
        </div>
      </div>
      <About />
      <Projects />
      <Contact />
    </main>
  );
}
