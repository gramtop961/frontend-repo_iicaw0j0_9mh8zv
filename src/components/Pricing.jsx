import React, { useState } from 'react';
import { Check, Cpu, Shield, Server, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { icon: Cpu, text: 'High clock CPUs (5GHz+ turbo)' },
  { icon: Server, text: 'NVMe storage & instant setup' },
  { icon: Shield, text: 'Enterprise DDoS protection' },
  { icon: Star, text: 'Easy panel with 1-click modpacks' },
];

const plans = [
  {
    name: 'Dirt',
    price: 3,
    ram: '1 GB RAM',
    slots: 'Up to 10 players',
    recommended: false,
    color: 'from-stone-400 to-emerald-400',
  },
  {
    name: 'Iron',
    price: 9,
    ram: '4 GB RAM',
    slots: 'Up to 25 players',
    recommended: true,
    color: 'from-emerald-500 to-lime-500',
  },
  {
    name: 'Diamond',
    price: 18,
    ram: '8 GB RAM',
    slots: 'Up to 50 players',
    recommended: false,
    color: 'from-cyan-400 to-emerald-400',
  },
];

const PlanCard = ({ plan, billing }) => {
  const price = billing === 'yearly' ? Math.round(plan.price * 10) : plan.price; // 2 months free

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={`relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur group ${
        plan.recommended ? 'ring-2 ring-emerald-400/60' : ''
      }`}
    >
      {plan.recommended && (
        <div className="absolute -top-3 left-6 text-[11px] px-2 py-1 rounded-md bg-gradient-to-r from-emerald-500 to-lime-500 text-black font-semibold">
          Most Popular
        </div>
      )}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">{plan.name}</h3>
        <div className={`h-8 w-8 rounded-md bg-gradient-to-br ${plan.color} opacity-80`} />
      </div>
      <div className="mt-4 flex items-end gap-1">
        <span className="text-4xl font-extrabold tracking-tight">${price}</span>
        <span className="text-white/60 mb-1 text-sm">/{billing === 'yearly' ? 'yr' : 'mo'}</span>
      </div>
      <div className="mt-1 text-sm text-white/70">{plan.ram}</div>
      <div className="text-sm text-white/70">{plan.slots}</div>

      <ul className="mt-6 space-y-2">
        {['DDoS protected network', 'NVMe storage', 'Full FTP access', '24/7 Support'].map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-white/80">
            <div className="h-5 w-5 rounded-sm bg-emerald-500/20 border border-emerald-400/30 grid place-items-center">
              <Check className="text-emerald-300" size={14} />
            </div>
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#checkout"
        className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-gradient-to-r from-emerald-500 to-lime-500 text-black font-semibold py-2.5 hover:from-emerald-400 hover:to-lime-400 transition shadow-lg shadow-emerald-500/20"
      >
        Deploy Server
      </a>
    </motion.div>
  );
};

export default function Pricing() {
  const [billing, setBilling] = useState('monthly');

  return (
    <section id="pricing" className="relative py-24">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Simple, fair pricing</h2>
          <p className="mt-3 text-white/70 max-w-2xl mx-auto">
            Start small and scale as your world grows. Modded and vanilla supported.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm">
          <button
            onClick={() => setBilling('monthly')}
            className={`px-3 py-1.5 rounded-md border ${
              billing === 'monthly'
                ? 'bg-white/10 border-white/20'
                : 'border-white/10 hover:bg-white/5'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling('yearly')}
            className={`px-3 py-1.5 rounded-md border ${
              billing === 'yearly'
                ? 'bg-white/10 border-white/20'
                : 'border-white/10 hover:bg-white/5'
            }`}
          >
            Yearly <span className="ml-1 text-emerald-300">(2 months free)</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} billing={billing} />
          ))}
        </div>

        <div id="features" className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="p-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] transition"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 grid place-items-center rounded-lg bg-gradient-to-br from-emerald-500/30 to-lime-500/30 border border-white/10">
                  <Icon className="text-emerald-300" size={20} />
                </div>
                <div className="text-sm text-white/80">{text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
