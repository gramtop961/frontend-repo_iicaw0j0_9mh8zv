import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const FloatingBlock = ({ delay = 0, x = 0, y = 0, size = 48, color = 'bg-emerald-500' }) => (
  <motion.div
    initial={{ y: y, x: x, rotate: 0, opacity: 0 }}
    animate={{ y: y - 20, x: x + 10, rotate: 2, opacity: 1 }}
    transition={{ repeat: Infinity, repeatType: 'reverse', duration: 4, delay, ease: 'easeInOut' }}
    className={`absolute ${color} rounded-sm shadow-xl shadow-emerald-500/20 border border-white/10`}
    style={{ width: size, height: size }}
  />
);

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-lime-500/20 rounded-full blur-3xl" />
      </div>

      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-12 gap-2 p-8">
          {Array.from({ length: 84 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-sm bg-white/5" />
          ))}
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-300/90 bg-emerald-500/10 border border-emerald-300/20 px-3 py-1 rounded-full text-xs font-medium">
              <Star size={14} /> Trusted by thousands of miners
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Power your Minecraft worlds with blazing performance
            </h1>
            <p className="mt-4 text-white/70 text-lg max-w-2xl">
              Instant setup, enterprise DDoS protection, and a buttery-smooth control panel. Build, explore, and conquer with servers optimized for Minecraft.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-gradient-to-r from-emerald-500 to-lime-500 text-black font-semibold shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-lime-400 transition"
              >
                Choose a Plan
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-white/10 text-white/90 hover:bg-white/5 transition"
              >
                Learn More
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 text-sm text-white/70">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-white">99.99%</div>
                <div>Uptime SLA</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-white">20+ Tbps</div>
                <div>DDoS Shield</div>
              </div>
            </div>
          </div>

          <div className="relative h-[420px] sm:h-[520px]">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-600/30 via-emerald-400/20 to-lime-400/30 border border-white/10 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]" />

              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-end gap-3">
                  <div className="grid grid-cols-6 gap-2">
                    <div className="w-16 h-16 bg-emerald-500 rounded-sm" />
                    <div className="w-16 h-24 bg-lime-400 rounded-sm" />
                    <div className="w-16 h-12 bg-emerald-400 rounded-sm" />
                    <div className="w-16 h-20 bg-lime-500 rounded-sm" />
                    <div className="w-16 h-14 bg-emerald-300 rounded-sm" />
                    <div className="w-16 h-10 bg-lime-300 rounded-sm" />
                  </div>
                  <div className="h-24 w-[2px] bg-white/15" />
                  <div className="flex-1">
                    <div className="text-white/90 font-semibold">Voxel-ready infrastructure</div>
                    <div className="text-white/70 text-sm">Built for blocky adventures — fast I/O, high clock speeds, and low latency worldwide.</div>
                  </div>
                </div>
              </div>

              <FloatingBlock delay={0} x={40} y={80} size={56} color="bg-emerald-400" />
              <FloatingBlock delay={0.5} x={160} y={140} size={40} color="bg-lime-400" />
              <FloatingBlock delay={0.8} x={280} y={100} size={48} color="bg-emerald-500" />
              <FloatingBlock delay={1.2} x={360} y={160} size={36} color="bg-lime-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
