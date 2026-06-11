export default function PoweringFuture() {
  return (
    <section id="powering-future" className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Powering the Future with Dronex + DronexAI</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Unlock unlimited potential by combining the power of autonomous drones with intelligent AI systems.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'AI-Powered Insights',
              description: 'Get real-time analytics and intelligent recommendations for every operation.',
            },
            {
              title: 'Autonomous Optimization',
              description: 'Let AI algorithms continuously optimize your drone operations for maximum efficiency.',
            },
            {
              title: 'Seamless Integration',
              description: 'Connect Dronex with DronexAI to unlock next-generation capabilities.',
            },
          ].map((item, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition" />
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 h-full group-hover:border-primary/50 transition">
                <h3 className="text-2xl font-bold mb-3 text-white">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
