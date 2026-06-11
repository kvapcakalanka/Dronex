import React from 'react';

export default function WhyDronexAI() {
  return (
    <section id="why-dronex" className="py-24 bg-slate-50 px-6 overflow-hidden relative">
      
      {/* Decorative Layered Sphere in Background */}
      <div className="absolute right-[-15%] bottom-[5%] w-[35vw] h-[35vw] max-w-[450px] opacity-20 pointer-events-none select-none z-0">
        <img src="/images/hollow-orb.png" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827]">Why DronexAI + Dronex</h2>
          <p className="text-xs text-[#0D9488] font-bold uppercase tracking-widest mt-1">Smarter. Safer. Stronger.</p>
          <p className="mt-3 text-slate-500 text-xs md:text-sm leading-relaxed">
            Dronex uses the power of blockchain AI to unlock a new level of drone intelligence – where every task is fast, secure, and automated.
          </p>
        </div>

        {/* Asymmetrical Dashboard Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-32 items-stretch">
          
          {/* Card 1: Adaptive AI */}
          <div className="md:col-span-3 bg-[#114036] text-white p-6 rounded-2xl flex flex-col justify-between shadow-sm min-h-[180px]">
            <h4 className="font-extrabold text-base tracking-wide">Adaptive AI <br />Intelligence</h4>
            <p className="text-[11px] text-teal-100/80 leading-relaxed mt-4">Dronex learns from its environment in real-time. With AI-powered learning, each flight becomes smarter and more efficient.</p>
          </div>

          {/* Card 2: Wide Central Cube Graphic Render */}
          <div className="md:col-span-6 bg-[#2CE0BF]/10 border border-[#2CE0BF]/30 rounded-2xl overflow-hidden flex items-center justify-center p-4 min-h-[180px]">
            <div className="w-48 h-48">
              <img src="/images/cube.png" alt="Fluid Glass Cube Core" className="w-full h-full object-contain scale-110" />
            </div>
          </div>

          {/* Card 3: Trustless Autonomy */}
          <div className="md:col-span-3 bg-[#114036] text-white p-6 rounded-2xl flex flex-col justify-between shadow-sm min-h-[180px]">
            <h4 className="font-extrabold text-base tracking-wide">Trustless <br />Autonomy</h4>
            <p className="text-[11px] text-teal-100/80 leading-relaxed mt-4">No middlemen. Every command and action is verified through blockchain, ensuring fully autonomous and tamper-proof operations.</p>
          </div>

          {/* Card 4: Glowing Particle Hand Graphic Card */}
          <div className="md:col-span-6 bg-[#2CE0BF]/10 border border-[#2CE0BF]/30 rounded-2xl overflow-hidden flex items-center justify-between pl-8 min-h-[160px]">
            <span className="font-extrabold text-slate-800 text-base max-w-[200px] leading-tight">Neural Sync Interface Channels</span>
            <div className="w-1/2 h-full relative self-end flex items-end">
              <img src="/images/glowing-hand.png" alt="" className="w-full h-auto object-contain object-bottom max-h-[140px]" />
            </div>
          </div>

          {/* Card 5: Smart Swarm Control */}
          <div className="md:col-span-3 bg-[#114036] text-white p-6 rounded-2xl flex flex-col justify-between shadow-sm min-h-[160px]">
            <h4 className="font-extrabold text-base tracking-wide">Smart Swarm <br />Control</h4>
            <p className="text-[11px] text-teal-100/80 leading-relaxed mt-4">Coordinate multiple drones as one smart unit. BlockAI enables seamless and intelligent teamwork across entire drone fleets.</p>
          </div>

          {/* Card 6: Mint Mint-Colored Head Sculpture Card */}
          <div className="md:col-span-3 bg-[#2CE0BF]/10 border border-[#2CE0BF]/30 rounded-2xl overflow-hidden flex items-center justify-center p-4 min-h-[160px]">
            <div className="w-32 h-32">
              <img src="/images/face-sculpture.png" alt="" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>

        {/* Sub-section: Glassmorphism Transparent vertical layout */}
        <div className="pt-16 border-t border-slate-200/60">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Powering the Future with Dronex + DronexAI</h3>
            <p className="text-xs text-slate-400 mt-2">Unlock smarter automation, trustless systems, and secure drone intelligence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {[
              { title: 'AI That Learns & Adapps', desc: 'DronexAI lets Dronex drones learn from real-time environments, improving performance with every flight.' },
              { title: 'Decentralized Decision-Making', desc: 'No central control. Dronex uses blockchain AI to make instant, secure, and smart decisions.' },
              { title: 'Autonomous Swarm Coordination', desc: 'Control fleets in perfect sync. Dronex + DronexAI allows safe and intelligent swarm operations anywhere.' }
            ].map((box, i) => (
              <div key={i} className="bg-white/40 backdrop-blur-xl border border-white rounded-2xl p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.02)] min-h-[240px] flex flex-col justify-center items-center">
                <div className="w-12 h-12 mb-4 opacity-10">
                  <img src="/images/logo.svg" alt="" className="w-full h-full object-contain" />
                </div>
                <h5 className="font-extrabold text-slate-800 text-base mb-3">{box.title}</h5>
                <p className="text-slate-500 text-xs leading-relaxed px-2">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}