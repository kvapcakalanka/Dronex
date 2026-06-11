import { aiFeatures } from '../../data/features'

export default function WhyDronexAI() {
  return (
    <section id="why-dronexai" className="relative py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center items-center">
            <div className="relative w-96 h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/20 rounded-full blur-3xl" />
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-primary via-secondary to-primary rounded-3xl opacity-60 transform rotate-45" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why DronexAI + Dronex</h2>
            <p className="text-gray-400 text-lg mb-12">
              The ultimate combination of AI-driven automation and utility-scale drone infrastructure.
            </p>

            <div className="space-y-6">
              {aiFeatures.map((feature, idx) => (
                <div key={idx} className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-5 hover:border-primary/50 transition">
                  <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
