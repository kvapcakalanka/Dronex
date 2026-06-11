import React from 'react';

export default function Features() {
  const cards = [
    { title: 'Instant Execution', img: '/images/arch-face.png', desc: 'Execute operations with near-zero delay. Dronex enables ultra-fast responses for time-sensitive environments.' },
    { title: 'Trusted Security', img: '/images/arch-globe.png', desc: 'Backed by blockchain, every transaction and action is recorded, encrypted, and protected from manipulation.' },
    { title: 'Seamless Integration', img: '/images/arch-fluid.png', desc: 'Easily connect with systems across industries. Dronex adapts to logistics, agriculture, defense, and more.' },
    { title: 'Intelligent Processing', img: '/images/arch-brain.png', desc: 'AI-driven performance ensures smarter decisions, optimized efficiency, and continuous learning over time.' },
  ];

  return (
    <section id="features" className="py-24 bg-white px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827]">Why Dronex?</h2>
          <p className="text-xl md:text-2xl font-bold text-[#0D9488] mt-1">It's Smarter, Safer, and Built for the Real World</p>
          <p className="mt-4 text-slate-500 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Dronex brings together AI, blockchain, and automation to power the next generation of connected systems. Whether flying, analyzing, or processing, Dronex makes every action faster, more secure, and fully decentralized – giving you full control in real-time.
          </p>
        </div>

        {/* Arched Cards Layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end mb-32">
          {cards.map((card, idx) => (
            <div 
              key={idx} 
              className="relative overflow-hidden bg-gradient-to-b from-[#E6F4F1] to-white border border-[#CCECE6] rounded-t-full pt-16 pb-8 px-6 text-center flex flex-col items-center h-[420px] justify-between shadow-sm group hover:shadow-md transition-shadow"
            >
              {/* Target Graphic masked into top curve profile */}
              <div className="w-32 h-32 relative mb-2 flex items-center justify-center mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-300">
                <img src={card.img} alt="" className="w-full h-full object-contain" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-base mb-2">{card.title}</h4>
                <p className="text-slate-500 text-[11px] leading-relaxed px-2">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Build Smarter Configuration Framework Split block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-12">
          
          {/* Left Block Side: 3x3 Fragment Matrix Grid Layout Panel */}
          <div className="lg:col-span-5 relative max-w-[420px] mx-auto w-full aspect-square">
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-lg border border-slate-100">
              <img 
                src="/images/build-smarter-grid.jpg" 
                alt="Dronex AI Architecture Split Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Block Side: List Timeline Specifications */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="text-2xl md:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight">
              Build Smarter, <br />Safer, and Faster with Dronex
            </h3>
            <p className="text-slate-400 text-xs md:text-sm mt-3 mb-8 max-w-xl">
              The Dronex toolkit helps you develop, test, and manage drone-based systems with ease. From automation to integration, everything you need is just a few clicks away.
            </p>

            <div className="space-y-6 max-w-xl">
              {[
                { title: 'Real-Time API Control', desc: 'Instantly connect to and manage drone functions. Fast, reliable, and ready for real-world automation.' },
                { title: 'Blockchain Security Layer', desc: 'Every task and command is secured by blockchain, ensuring trust, transparency, and protection.' },
                { title: 'Smart Automation Kit', desc: 'Easily build custom flight patterns, delivery paths, or patrols using our visual logic tools - no coding needed.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-5 h-5 rounded-full shrink-0 mt-0.5">
                    <img src="/images/hollow-orb.png" alt="" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-sm md:text-base">{item.title}</h5>
                    <p className="text-slate-500 text-xs md:text-sm mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}