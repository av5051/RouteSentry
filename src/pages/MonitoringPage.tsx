import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Activity, Signal, Wifi, Cpu, Radio, Hash } from "lucide-react";

export default function MonitoringPage() {
  const [uptime, setUptime] = useState(0);
  const [activeNodes, setActiveNodes] = useState(124);

  useEffect(() => {
    const interval = setInterval(() => {
      setUptime(prev => prev + 1);
      if (Math.random() > 0.8) setActiveNodes(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen py-20 px-4 bg-cyber-black relative overflow-hidden">
      {/* Matrix Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none select-none overflow-hidden text-neon-blue font-mono text-[8px] leading-tight">
        {Array.from({ length: 100 }).map((_, i) => (
          <div key={i}>{Math.random().toString(2).substring(2, 50)}</div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-16">
          <div className="flex items-center gap-2 text-neon-blue/60 font-mono text-[10px] tracking-widest uppercase mb-4">
             <Signal size={14} className="animate-pulse" /> Live System Pulse
          </div>
          <h1 className="text-6xl font-display font-black text-white mb-4 italic tracking-tight">REAL-TIME MONITORING</h1>
          <div className="h-0.5 w-full bg-gradient-to-r from-neon-blue to-transparent" />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* System Logs */}
           <div className="lg:col-span-8 space-y-8">
              <div className="glass-morphism rounded-3xl p-8 border-white/5 h-[500px] flex flex-col font-mono">
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white text-xs font-bold flex items-center gap-2">
                       <Cpu size={16} /> SYSTEM_KERNEL_LOGS
                    </h3>
                    <div className="flex gap-2">
                       <div className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
                       <div className="w-2 h-2 rounded-full bg-white/10" />
                       <div className="w-2 h-2 rounded-full bg-white/10" />
                    </div>
                 </div>
                 <div className="flex-1 overflow-y-auto space-y-2 text-[10px] text-neon-blue/80 opacity-70">
                    <p>{`[${new Date().toLocaleTimeString()}] >> INITIALIZING VECTOR ANALYZER...`}</p>
                    <p>{`[${new Date().toLocaleTimeString()}] >> CONNECTING TO DISTRIBUTED SENTINEL CLUSTERS...`}</p>
                    <p className="text-green-500">{`[${new Date().toLocaleTimeString()}] >> HANDSHAKE SUCCESSFUL: NODE_ID#7x02`}</p>
                    <p>{`[${new Date().toLocaleTimeString()}] >> SAMPLING_FREQUENCY: 100Hz`}</p>
                    <p>{`[${new Date().toLocaleTimeString()}] >> ANALYZING SECTOR_7_B ANOMALIES...`}</p>
                    <p className="text-neon-red">{`[${new Date().toLocaleTimeString()}] >> WARN: HIGH_VIBRATION_CLUSTER_IDENTIFIED_GPS:13.03,77.56`}</p>
                    <p>{`[${new Date().toLocaleTimeString()}] >> BROADCASTING_TO_PUBLIC_INDEX...`}</p>
                    <p>{`[${new Date().toLocaleTimeString()}] >> COMPILING TELEMETRY SHARD #9213...`}</p>
                    <p>{`[${new Date().toLocaleTimeString()}] >> KERNEL_TIME_OFFSET: 0.0002ms`}</p>
                    <p className="text-neon-purple">{`[${new Date().toLocaleTimeString()}] >> AI_PREDICTION: ROAD_DEGRADATION_CONFIRMED`}</p>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="glass-morphism p-6 rounded-2xl border-white/5 flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full border-2 border-neon-blue/20 flex items-center justify-center text-neon-blue">
                       <Radio size={32} className="animate-bounce" />
                    </div>
                    <div>
                       <h4 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Active nodes</h4>
                       <div className="text-3xl font-display font-black text-white">{activeNodes}</div>
                    </div>
                 </div>
                 <div className="glass-morphism p-6 rounded-2xl border-white/5 flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full border-2 border-neon-purple/20 flex items-center justify-center text-neon-purple">
                       <Hash size={32} />
                    </div>
                    <div>
                       <h4 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Shard throughput</h4>
                       <div className="text-3xl font-display font-black text-white">428 pts/s</div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Metrics Panel */}
           <div className="lg:col-span-4 space-y-6">
              <div className="glass-morphism rounded-3xl p-8 border-white/5">
                 <h3 className="text-white font-bold text-sm mb-6 flex items-center gap-2">
                    <Wifi size={18} className="text-neon-blue" /> NETWORK STATUS
                 </h3>
                 <div className="space-y-6">
                    <div>
                       <div className="flex justify-between text-[10px] text-slate-500 mb-2 uppercase font-bold">Latency <span className="text-white">12ms</span></div>
                       <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                             animate={{ x: [0, 10, 0] }}
                             transition={{ duration: 1, repeat: Infinity }}
                             className="w-full h-full bg-neon-blue"
                          />
                       </div>
                    </div>
                    <div>
                       <div className="flex justify-between text-[10px] text-slate-500 mb-2 uppercase font-bold">Packet Loss <span className="text-white">0.00%</span></div>
                       <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="w-full h-full bg-green-500 opacity-20" />
                       </div>
                    </div>
                    <div>
                       <div className="flex justify-between text-[10px] text-slate-500 mb-2 uppercase font-bold">Coverage <span className="text-white">Global</span></div>
                       <div className="flex gap-1 h-4 items-end">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className={`flex-1 rounded-sm ${i < 10 ? 'bg-neon-blue' : 'bg-white/10'}`} style={{ height: `${Math.random() * 100}%` }} />
                          ))}
                       </div>
                    </div>
                 </div>
              </div>

              <div className="glass-morphism rounded-3xl p-8 border-white/5 text-center">
                 <div className="inline-block p-4 bg-neon-blue/10 rounded-full border border-neon-blue/20 mb-4">
                    <Activity className="text-neon-blue animate-pulse" size={32} />
                 </div>
                 <h4 className="text-white font-bold text-xl mb-1">SYSTEM UPTIME</h4>
                 <div className="text-4xl font-display font-black text-neon-blue mb-2">{uptime}s</div>
                 <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Running Version 4.0.2-Stable</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
