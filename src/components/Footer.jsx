import React from 'react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(34,197,94,0.06),transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 bg-emerald-500 rounded-sm shadow-lg shadow-emerald-500/30 border border-emerald-300/40" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-lime-400 rounded-sm border border-lime-200/40" />
            </div>
            <span className="font-bold tracking-tight text-lg">BlockHost</span>
          </div>
          <div className="text-sm text-white/60">
            © {new Date().getFullYear()} BlockHost. Not affiliated with Mojang or Microsoft.
          </div>
        </div>
      </div>
    </footer>
  );
}
