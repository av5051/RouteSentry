import { motion } from "motion/react";
import { Activity, Landmark, ShieldCheck, AlertCircle, FileSpreadsheet, Send } from "lucide-react";

export default function InfrastructurePage() {
  const regions = [
    { name: "Downtown Core", score: 84, status: "GOOD", potholes: 12, trend: "Stable" },
    { name: "East Industrial", score: 42, status: "CRITICAL", potholes: 156, trend: "Degrading" },
    { name: "North Suburbs", score: 76, status: "FAIR", potholes: 29, trend: "Improving" },
    { name: "West Highway", score: 91, status: "EXCELLENT", potholes: 5, trend: "Stable" },
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12">
          
          {/* Main Content */}
          <div className="md:col-span-3 space-y-12">
             <header>
                <div className="flex items-center gap-3 text-neon-blue font-mono text-[10px] tracking-[0.3em] uppercase mb-4">
                   <Landmark size={14} /> PUBLIC TRUST PROTOCOL
                </div>
                <h1 className="text-5xl font-display font-black text-white leading-tight">DEMAND BETTER ROADS THROUGH <span className="text-neon-blue italic">DATA.</span></h1>
             </header>

             <section className="p-8 glass-morphism rounded-3xl relative overflow-hidden border-neon-blue/20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/5 rounded-full blur-3xl" />
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <ShieldCheck className="text-neon-blue" /> WHY PUBLIC ACCESS MATTERS
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex-shrink-0 flex items-center justify-center text-neon-blue border border-white/5 font-display font-bold">01</div>
                    <div>
                      <h3 className="text-white font-bold text-sm mb-1">Government Accountability</h3>
                      <p className="text-xs text-slate-400">Verifiable, crowdsourced data prevents "paper repairs" and ensures taxes are used where the asphalt is actually failing.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex-shrink-0 flex items-center justify-center text-neon-blue border border-white/5 font-display font-bold">02</div>
                    <div>
                      <h3 className="text-white font-bold text-sm mb-1">Insurance Integrity</h3>
                      <p className="text-xs text-slate-400">Protect yourself after vehicle damage by proving a known hazardous infrastructure condition existed at the time of claim.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex-shrink-0 flex items-center justify-center text-neon-blue border border-white/5 font-display font-bold">03</div>
                    <div>
                      <h3 className="text-white font-bold text-sm mb-1">Emergency Route Optimization</h3>
                      <p className="text-xs text-slate-400">Ambulances and fire trucks can avoid high-vibration zones that might compromise life-saving equipment or patient stability.</p>
                    </div>
                  </div>
                </div>
             </section>

             <section>
                <h2 className="text-2xl font-display font-bold text-white mb-8 border-b border-white/10 pb-4">REGIONAL SCOREBOARD</h2>
                <div className="grid gap-4">
                   {regions.map((region) => (
                     <div key={region.name} className="glass-morphism p-6 rounded-2xl flex flex-wrap items-center justify-between gap-4 border-white/5 hover:border-white/10 transition-all">
                        <div className="flex items-center gap-4">
                           <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold font-display ${
                             region.score > 80 ? 'bg-green-500/20 text-green-400' : 
                             region.score > 60 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-neon-red/20 text-neon-red'
                           }`}>
                              {region.score}
                           </div>
                           <div>
                              <h4 className="text-white font-bold">{region.name}</h4>
                              <p className="text-[10px] text-slate-500 uppercase tracking-widest">{region.potholes} Potholes Detected</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-6">
                           <div className="text-right">
                              <span className="text-[10px] font-mono text-slate-600 block">STATUS</span>
                              <span className={`text-xs font-bold ${
                                region.status === 'CRITICAL' ? 'text-neon-red' : 'text-slate-300'
                              }`}>{region.status}</span>
                           </div>
                           <div className="text-right min-w-[80px]">
                              <span className="text-[10px] font-mono text-slate-600 block">TREND</span>
                              <span className="text-xs font-bold text-slate-300">{region.trend}</span>
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
             </section>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-2 space-y-8">
             <div className="glass-morphism rounded-3xl p-8 border-neon-purple/20 bg-neon-purple/5">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                   <AlertCircle className="text-neon-purple" size={18} /> REPORT ANOMALY
                </h3>
                <p className="text-xs text-slate-400 mb-6 font-mono">Found a severe hazard not listed? File a community infrastructure report.</p>
                <div className="space-y-4">
                   <input className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-600 focus:border-neon-purple outline-none" placeholder="Location Description" />
                   <textarea className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-600 focus:border-neon-purple outline-none min-h-[100px]" placeholder="Hazard Details..." />
                   <button className="w-full py-3 bg-neon-purple/20 border border-neon-purple/40 text-neon-purple font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-neon-purple/30 transition-all uppercase text-[10px] tracking-widest">
                      <Send size={14} /> SUBMIT TO PUBLIC INDEX
                   </button>
                </div>
             </div>

             <div className="glass-morphism rounded-3xl p-8 border-white/5">
                <FileSpreadsheet className="text-neon-blue mb-4" size={32} />
                <h3 className="text-white font-bold mb-2">Transparency Export</h3>
                <p className="text-xs text-slate-500 mb-6">Download the latest infrastructure health audit for legal or civic use.</p>
                <button className="w-full py-3 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-xl hover:bg-white/10 transition-all uppercase tracking-widest">
                   DOWNLOAD AUDIT (.PDF)
                </button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
