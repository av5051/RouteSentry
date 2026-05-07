import { motion } from "motion/react";
import { Info, Target, Users, BookOpen, Heart, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center mb-20"
        >
          <div className="w-20 h-20 bg-neon-blue/20 rounded-3xl flex items-center justify-center mx-auto mb-8 neon-border-blue rotate-12">
            <Info size={40} className="text-neon-blue -rotate-12" />
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-6">OUR MISSION</h1>
          <p className="text-xl text-slate-400 font-light leading-relaxed">
            Revolutionizing public safety through transparent infrastructure intelligence.
          </p>
        </motion.div>

        <div className="space-y-32">
           <section className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-[10px] font-bold uppercase tracking-widest">The Problem</div>
                 <h2 className="text-3xl font-display font-bold text-white">Invisibly Dangerous Paths</h2>
                 <p className="text-slate-400 leading-relaxed">Most road hazards are invisible to the naked eye until it's too late. Potholes, uneven expansion joints, and excessive vibration cause thousands of accidents annually, yet the data on these conditions remains trapped in government silos or simply unrecorded.</p>
              </div>
              <div className="glass-morphism aspect-video rounded-3xl overflow-hidden relative border-white/10">
                 <div className="absolute inset-0 animated-grid opacity-30" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1/2 h-1/2 border border-neon-blue/20 rounded-full animate-ping" />
                 </div>
              </div>
           </section>

           <section className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
              <div className="glass-morphism aspect-video rounded-3xl overflow-hidden relative border-white/10 order-2 md:order-1">
                 <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple/20 to-transparent" />
                 <div className="p-8 font-mono text-[10px] text-neon-purple/70">
                    {`>> INGEST_TELEMETRY: ACTIVE\n>> MAPPING_VECTOR_FIELDS: OK\n>> DETECTING_ANOMALIES: 42 Found\n>> UPDATE: INFRA_INDEX_v1.0.4`}
                 </div>
              </div>
              <div className="space-y-6 order-1 md:order-2">
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/30 text-neon-purple text-[10px] font-bold uppercase tracking-widest">The Solution</div>
                 <h2 className="text-3xl font-display font-bold text-white">Crowdsourced Sentinels</h2>
                 <p className="text-slate-400 leading-relaxed">Route Sentry turns every vehicle into an infrastructure sensor. By leveraging the accelerometers already present in our devices, we can map the exact magnitude of every impact, creating a real-world digital twin of road safety.</p>
              </div>
           </section>

           <section className="text-center">
              <h2 className="text-4xl font-display font-bold text-white mb-16 uppercase italic">CORE VALUES</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 <div className="p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-neon-blue/20 transition-all">
                    <Target size={32} className="text-neon-blue mx-auto mb-6" />
                    <h3 className="text-white font-bold mb-2">PRECISION</h3>
                    <p className="text-xs text-slate-500">Mathematical rigor in telemetry parsing and anomaly detection.</p>
                 </div>
                 <div className="p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-neon-blue/20 transition-all">
                    <Globe size={32} className="text-neon-blue mx-auto mb-6" />
                    <h3 className="text-white font-bold mb-2">OPENNESS</h3>
                    <p className="text-xs text-slate-500">All infrastructure data should be public and royalty-free.</p>
                 </div>
                 <div className="p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-neon-blue/20 transition-all">
                    <Users size={32} className="text-neon-blue mx-auto mb-6" />
                    <h3 className="text-white font-bold mb-2">COMMUNITY</h3>
                    <p className="text-xs text-slate-500">Driven by tens of thousands of voluntary road sentinels.</p>
                 </div>
              </div>
           </section>
        </div>

        <footer className="mt-32 pt-20 border-t border-white/10 text-center">
           <h3 className="text-white font-bold text-xl mb-4">WANT TO RUN A SENTRY UNIT?</h3>
           <p className="text-slate-500 mb-8">Join the movement and start contributing data today.</p>
           <button className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:invert transition-all">JOIN THE FLEET</button>
        </footer>
      </div>
    </div>
  );
}
