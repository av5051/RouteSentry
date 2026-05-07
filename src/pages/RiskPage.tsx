import { motion } from "motion/react";
import { ShieldAlert, TriangleAlert, Car, Ghost, Wind, Flame, Navigation } from "lucide-react";

export default function RiskPage() {
  const risks = [
    { 
      id: "R-702", 
      type: "High Risk Area", 
      location: "East Corridor - Sector 4", 
      vibration: "2.8g", 
      impact: "Two-Wheeler Danger",
      severity: "CRITICAL",
      color: "text-neon-red",
      bg: "bg-neon-red/10",
      border: "border-neon-red/20",
      icon: <Flame size={24} />
    },
    { 
      id: "R-911", 
      type: "Vehicle Damage Zone", 
      location: "Bridge Overpass A-12", 
      vibration: "2.4g", 
      impact: "Tire Replacement Likely",
      severity: "SEVERE",
      color: "text-orange-400",
      bg: "bg-orange-400/10",
      border: "border-orange-400/30",
      icon: <ShieldAlert size={24} />
    },
    { 
      id: "R-104", 
      type: "Emergency Slowdown", 
      location: "Downtown Tunnel Entrance", 
      vibration: "1.9g", 
      impact: "Brake Fade Warning",
      severity: "MODERATE",
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
      border: "border-yellow-400/30",
      icon: <Wind size={24} />
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-red/10 border border-neon-red/30 mb-6"
          >
            <TriangleAlert size={16} className="text-neon-red" />
            <span className="text-neon-red text-[10px] font-bold uppercase tracking-widest">Active Hazard Feed</span>
          </motion.div>
          <h1 className="text-6xl font-display font-black text-white mb-6">ACCIDENT RISK INDEX</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">Automated risk assessment based on repeated vibration spikes and infrastructure clustering.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {risks.map((risk, index) => (
             <motion.div
               key={risk.id}
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: index * 0.1 }}
               className={`glass-morphism p-8 rounded-[2rem] border-2 ${risk.border} relative overflow-hidden group`}
             >
                <div className={`absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity ${risk.color}`}>
                  {risk.icon}
                </div>
                <div className="flex justify-between items-start mb-8">
                   <div className={`px-4 py-1 rounded-full ${risk.bg} ${risk.color} text-[10px] font-bold tracking-widest`}>
                      {risk.severity}
                   </div>
                   <span className="text-slate-600 font-mono text-xs">{risk.id}</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-1 uppercase tracking-tight">{risk.type}</h3>
                <p className="text-slate-500 text-sm mb-6 flex items-center gap-2">
                   <Navigation size={14} /> {risk.location}
                </p>
                <div className="space-y-4">
                   <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Peak Vibrations</span>
                      <span className={`font-mono font-bold ${risk.color}`}>{risk.vibration}</span>
                   </div>
                   <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${risk.color.replace('text', 'bg')}`} style={{ width: risk.severity === 'CRITICAL' ? '85%' : risk.severity === 'SEVERE' ? '65%' : '40%' }} />
                   </div>
                   <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${risk.bg} ${risk.color}`}>
                        <Car size={16} />
                      </div>
                      <span className="text-[10px] text-slate-300 font-medium">{risk.impact}</span>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

        <div className="mt-20 glass-morphism rounded-[3rem] p-12 border-white/5 text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-neon-purple/5 pointer-events-none" />
           <Ghost size={64} className="text-neon-purple/20 mx-auto mb-8" />
           <h2 className="text-4xl font-display font-bold text-white mb-6">PREDICTIVE DANGER SCANNING</h2>
           <p className="text-slate-400 max-w-2xl mx-auto mb-10 italic">
             "The Ghost in the Infrastructure" — our AI model analyzes historical telemetry patterns to predict where road cracks will evolve into severe potholes before they happen.
           </p>
           <button className="px-8 py-4 bg-neon-purple text-black font-bold rounded-xl shadow-[0_0_20px_rgba(188,19,254,0.4)] hover:scale-105 transition-all">
             UPGRADE TO AI PREDICTIONS
           </button>
        </div>
      </div>
    </div>
  );
}
