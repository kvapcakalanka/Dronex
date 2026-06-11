import React from 'react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col items-center justify-center bg-radial-grid overflow-hidden px-6">
      
      {/* Left Framed Floating Geometric Orb */}
      <div className="absolute left-[-15%] md:left-[-10%] top-[15%] w-[45vw] h-[45vw] max-w-[600px] pointer-events-none select-none z-0">
        <img 
          src="/images/hollow-orb.png" 
          alt="" 
          className="w-full h-full object-contain animate-[pulse_6s_ease-in-out_infinite]"
        />
      </div>

      {/* Right Framed Floating Geometric Orb */}
      <div className="absolute right-[-15%] md:right-[-10%] top-[15%] w-[45vw] h-[45vw] max-w-[600px] pointer-events-none select-none z-0">
        <img 
          src="/images/hollow-orb.png" 
          alt="" 
          className="w-full h-full object-contain scale-x-[-1] animate-[pulse_6s_ease-in-out_infinite_1s]"
        />
      </div>

      {/* Center Framework */}
      <div className="max-w-4xl text-center z-10 flex flex-col items-center relative">
        {/* Orbital rings illustration behind header text */}
        <div className="absolute inset-0 w-[140%] h-[140%] -top-[20%] -left-[20%] border border-dashed border-teal-500/10 rounded-full pointer-events-none flex items-center justify-center">
          <div className="w-[75%] h-[75%] border border-dashed border-emerald-500/20 rounded-full flex items-center justify-center">
            <div className="w-[60%] h-[60%] border border-slate-200 rounded-full"></div>
          </div>
        </div>

        <h1 className="text-4xl md:text-[56px] font-extrabold text-[#111827] tracking-tight leading-[1.15] max-w-3xl">
          Your Key to the <br />
          <span className="text-[#0D9488]">AI-Driven Utility Ecosystem</span>
        </h1>
        
        <p className="mt-6 text-sm md:text-base text-slate-600 max-w-xl font-medium leading-relaxed">
          "Dronex bridges the physical and digital worlds, using advanced tech to create seamless, user-controlled interactions."
        </p>

        <button className="mt-8 px-10 py-3.5 bg-[#0D9488] hover:bg-teal-700 text-white text-sm font-semibold rounded-full shadow-lg shadow-teal-600/20 transition-all transform hover:scale-[1.02]">
          Get Started
        </button>

        {/* Glass Box Container Card View */}
        <div className="mt-16 w-full max-w-[640px] bg-white/70 backdrop-blur-xl border border-white rounded-2xl p-6 shadow-[0_20px_50px_rgba(13,148,136,0.06)] text-center">
          <h3 className="text-base font-bold text-[#0F766E] tracking-wide">Smart Utility, Instant Power</h3>
          <p className="mt-2 text-xs md:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
            Experience real-time transactions, unmatched scalability, and cutting-edge blockchain innovation – all driven by the intelligence of Dronex.
          </p>
        </div>
      </div>
    </section>
  );
}