import React from 'react';

export default function PoweringPossibilities() {
  return (
    <section className="py-24 bg-white px-6 overflow-hidden relative">
      
      {/* Decorative Orbs Frame Placement flanking sides */}
      <div className="absolute left-[-10%] top-[25%] w-[30vw] h-[30vw] max-w-[400px] opacity-30 pointer-events-none select-none">
        <img src="/images/hollow-orb.png" alt="" className="w-full h-full object-contain" />
      </div>
      <div className="absolute right-[-10%] bottom-[10%] w-[30vw] h-[30vw] max-w-[400px] opacity-30 pointer-events-none select-none">
        <img src="/images/hollow-orb.png" alt="" className="w-full h-full object-contain scale-x-[-1]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827]">Powering Possibilities with Dronex</h2>
          <p className="text-slate-400 text-xs md:text-sm mt-2">Unlock real-time drone finance, AI precision, and decentralized freedom – all from one powerful token.</p>
        </div>

        {/* Structural Flexible Modular Dashboard Container */}
        <div className="max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Left Block Side Column (Crypto Prices + BNB Balance Overlay) */}
          <div className="md:col-span-4 space-y-6">
            {/* Rates Table Card */}
            <div className="bg-[#114036] text-white rounded-2xl p-5 shadow-md space-y-4">
              {[
                { name: 'Bitcoin', symbol: 'BTC', price: '$18,932', icon: '/images/btc.svg' },
                { name: 'Ethereum', symbol: 'ETH', price: '$1,326', icon: '/images/eth.svg' },
                { name: 'Tether', symbol: 'USDT', price: '$1.00', icon: '/images/usdt.svg' }
              ].map((coin, index) => (
                <div key={index} className="flex justify-between items-center bg-white/5 border border-white/5 rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">{coin.symbol[0]}</div>
                    <span className="text-xs font-bold tracking-wide">{coin.name}</span>
                  </div>
                  <span className="text-xs text-[#2CE0BF] font-mono font-bold">{coin.price}</span>
                </div>
              ))}
            </div>

            {/* BNB Token Sub-Card with inline graph line */}
            <div className="bg-[#164E42] text-white rounded-2xl p-5 shadow-md">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] text-teal-200/60 font-semibold uppercase tracking-wider">BNB Token Balance</p>
                  <h4 className="text-xl font-black mt-0.5">$245.23</h4>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">Active</span>
              </div>
              {/* Minimal Line chart canvas wireframe element mimic */}
              <div className="h-12 w-full mt-4 flex items-end">
                <svg viewBox="0 0 100 30" className="w-full h-full text-[#2CE0BF]" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round">
                  <path d="M0 25 Q15 5, 30 20 T60 10 T90 22 T100 5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Center Column: Core Token Swap Controller Panel */}
          <div className="md:col-span-5 bg-[#0A2621] text-white rounded-2xl p-6 shadow-xl border border-white/5 flex flex-col justify-between min-h-[360px]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-extrabold uppercase tracking-wider text-teal-200">Swap</span>
                <span className="text-[11px] text-slate-400 font-medium">Slippage: 0.5%</span>
              </div>

              <div className="space-y-4 relative">
                {/* Input 1 */}
                <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">From</label>
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-sm tracking-wide">ETH</span>
                    <input type="text" readOnly value="1.0" className="bg-transparent text-right font-mono font-bold text-sm outline-none text-[#2CE0BF]" />
                  </div>
                </div>

                {/* Swap Arrow Center Overlay Toggle Circle */}
                <div className="absolute left-1/2 -translate-x-1/2 top-[32%] -translate-y-1/2 w-8 h-8 rounded-full bg-[#114036] border border-teal-500/30 flex items-center justify-center shadow-md cursor-pointer z-10 text-[#2CE0BF] hover:bg-teal-800 transition-colors">
                  ⇄
                </div>

                {/* Input 2 */}
                <div className="bg-black/20 border border-white/5 p-4 rounded-xl">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">To (Estimated)</label>
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-sm tracking-wide">FTM</span>
                    <input type="text" readOnly value="26.18084" className="bg-transparent text-right font-mono font-bold text-sm outline-none text-slate-300" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-between items-center text-[11px] text-slate-400 px-1">
                <span>1 Inch Token cost</span>
                <span className="font-mono">1.02118 (~$1.56)</span>
              </div>
            </div>

            <button className="w-full mt-8 py-3 bg-[#2CE0BF] hover:bg-[#25c4a7] text-[#0A2621] font-black text-xs tracking-widest rounded-xl transition shadow-lg shadow-emerald-400/10 uppercase">
              Swap Assets
            </button>
          </div>

          {/* Right Column: Active Balance Module Frame */}
          <div className="md:col-span-3 space-y-6">
            {/* Active Balance floating glass layer card */}
            <div className="bg-gradient-to-br from-white/90 to-slate-50/50 border border-slate-200/60 rounded-2xl p-5 shadow-sm min-h-[140px] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute right-2 top-2 w-16 h-16 opacity-80 mix-blend-multiply">
                <img src="/images/cloud-glass.png" alt="" className="w-full h-full object-contain" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active balance</p>
                <h4 className="text-2xl font-black text-slate-800 mt-1">$ 6,892.77</h4>
              </div>
            </div>

            {/* Micro Axis Data Graph Visual Panel */}
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold mb-4">
                <span>Performance Index</span>
                <span className="text-emerald-500 font-mono">+12.4%</span>
              </div>
              <div className="h-28 w-full flex items-end justify-between gap-1 pt-2">
                {/* Vertical metric indicators mimicking graph sidebar grids */}
                <div className="w-full h-full flex flex-col justify-between text-[9px] text-slate-300 font-mono pr-2 border-r border-slate-50">
                  <span>$600</span><span>$400</span><span>$200</span>
                </div>
                <div className="w-4 h-[40%] bg-teal-500/10 rounded-t-sm"></div>
                <div className="w-4 h-[65%] bg-teal-500/20 rounded-t-sm"></div>
                <div className="w-4 h-[50%] bg-[#114036] rounded-t-sm"></div>
                <div className="w-4 h-[85%] bg-[#2CE0BF] rounded-t-sm"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}