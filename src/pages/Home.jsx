import Features from '../components/Features/Features'
import Hero from '../components/Hero/Hero'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <section id="platform" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200/80">Security</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Enterprise controls for regulated drone programs.
            </h2>
          </div>
          <div className="text-slate-300">
            <p>
              Role-based access, audit logs, and encrypted telemetry help Dronex fit into existing
              operational and compliance workflows.
            </p>
            <p className="mt-4">Designed to support pilots, dispatchers, and leadership without adding friction.</p>
          </div>
        </div>
      </section>
    </>
  )
}