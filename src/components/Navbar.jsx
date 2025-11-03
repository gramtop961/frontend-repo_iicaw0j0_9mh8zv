import React from 'react';
import { Rocket, Shield } from 'lucide-react';

const NavLink = ({ children, href = '#' }) => (
  <a
    href={href}
    className="text-sm text-white/80 hover:text-white transition-colors px-3 py-2"
  >
    {children}
  </a>
);

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-[#0b0f14]/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 bg-emerald-500 rounded-sm shadow-lg shadow-emerald-500/30 border border-emerald-300/40" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-lime-400 rounded-sm border border-lime-200/40" />
            </div>
            <span className="font-bold tracking-tight text-lg">BlockHost</span>
          </div>

          <nav className="hidden md:flex items-center">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
            <NavLink href="#status">Status</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#"
              className="hidden sm:flex items-center gap-2 text-sm px-3 py-2 rounded-md border border-white/10 hover:border-white/20 hover:bg-white/5 transition"
            >
              <Shield size={16} />
              <span>Panel Login</span>
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md bg-gradient-to-r from-emerald-500 to-lime-500 text-black font-medium hover:from-emerald-400 hover:to-lime-400 transition shadow-lg shadow-emerald-500/20"
            >
              <Rocket size={16} />
              <span>Get Started</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
