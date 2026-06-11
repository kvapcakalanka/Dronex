export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32">
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 max-w-7xl mx-auto px-6 w-full">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-primary/50">
            AI-Driven Utility Platform
          </span>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
            Your Key to the<br />
            <span className="text-primary">AI-Driven</span> Utility<br />Ecosystem
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-lg">
            Dronex brings together AI, blockchain, and utility networks to create the future of autonomous systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-primary text-black px-8 py-3 rounded-full font-bold hover:opacity-90 transition">
              Get Started
            </button>
            <button className="border border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary/10 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* 3D Shape Placeholder */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-80 h-80 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur-3xl" />
            <div className="relative w-64 h-64 bg-gradient-radial from-primary/40 to-transparent rounded-full flex items-center justify-center">
              <div className="w-48 h-48 bg-gradient-to-br from-primary to-secondary rounded-full opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}