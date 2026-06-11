export default function PoweringPossibilities() {
  return (
    <section id="powering-possibilities" className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Powering Possibilities with Dronex</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real-time dashboard and ecosystem monitoring for your drone operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur border border-white/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-6">Swap</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-black/40 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center text-xs font-bold">D</div>
                  <span className="text-sm">DRONEX</span>
                </div>
                <span className="text-primary font-semibold">$1.423</span>
              </div>
              <div className="flex items-center justify-between bg-black/40 rounded-lg p-4">
                <span className="text-sm">Total Value Locked</span>
                <span className="text-primary font-semibold">$5,882.77</span>
              </div>
            </div>
            <div className="mt-6 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-end justify-around p-4">
              {[40, 60, 45, 70, 55, 80, 65].map((h, i) => (
                <div key={i} className="bg-primary/60 rounded-t" style={{ height: `${h}%`, width: '12%' }} />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Real-Time APY', value: '12.4%' },
              { label: 'Active Drones', value: '2,847' },
              { label: 'Total Missions', value: '48,392' },
              { label: 'Success Rate', value: '99.8%' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-gradient-to-r from-primary/20 to-transparent border border-primary/30 rounded-lg p-6">
                <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
