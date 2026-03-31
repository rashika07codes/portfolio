"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  // Section 1: 0% to 25%
  const opacity1 = useTransform(progress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(progress, [0, 0.25], [0, -100]);

  // Section 2: 30% to 55%
  const opacity2 = useTransform(progress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.2, 0.55], [100, -100]);

  // Section 3: 60% to 85%
  const opacity3 = useTransform(progress, [0.5, 0.6, 0.75, 0.85], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.5, 0.85], [100, -100]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center px-8 md:px-24">
      {/* Section 1 */}
      <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute inset-x-0 flex items-center justify-center top-1/2 -translate-y-1/2 pt-10">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-center leading-tight">
          Rashika Sharma.<br/>
          <span className="text-white/50 text-2xl md:text-4xl font-light">Project Manager & Gen AI Developer.</span>
        </h1>
      </motion.div>

      {/* Section 2 */}
      <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute inset-x-8 md:inset-x-24 top-1/2 -translate-y-1/2">
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
          I build <span className="text-emerald-400 font-light italic">smart</span><br/>
          digital solutions<br/>
          & automate workflows.
        </h2>
      </motion.div>

      {/* Section 3 */}
      <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute inset-x-8 md:inset-x-24 top-1/2 -translate-y-1/2 flex flex-col items-end text-right">
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight mb-8">
          Bridging design <br/>
          <span className="font-light text-white/50">and</span> <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">engineering.</span>
        </h2>
        <a href="#contact" className="text-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-3 rounded-full transition-all duration-300 w-fit pointer-events-auto">
          Let's Work Together
        </a>
      </motion.div>
    </div>
  );
}
