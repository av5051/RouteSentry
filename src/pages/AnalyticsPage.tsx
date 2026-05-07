import { useState, useEffect } from "react";
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie
} from "recharts";
import { motion } from "motion/react";
import { collection, query, limit, getDocs, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Activity, Thermometer, TrendingUp, AlertTriangle } from "lucide-react";

export default function AnalyticsPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const q = query(collection(db, "telemetry"), orderBy("timestamp", "desc"), limit(100));
      const snapshot = await getDocs(q);
      const points = snapshot.docs.map(doc => ({ 
        time: new Date(doc.data().timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        magnitude: doc.data().magnitude,
        severity: doc.data().severity
      })).reverse();
      setData(points);
      setLoading(false);
    };
    fetchData();
  }, []);

  const severityCounts = [
    { name: 'Excellent', value: data.filter(d => d.severity === 'excellent').length, color: '#22c55e' },
    { name: 'Moderate', value: data.filter(d => d.severity === 'moderate').length, color: '#facc15' },
    { name: 'Poor', value: data.filter(d => d.severity === 'poor').length, color: '#fb923c' },
    { name: 'Severe', value: data.filter(d => d.severity === 'severe').length, color: '#ff0055' },
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-display font-black text-white mb-2">INFRASTRUCTURE ANALYTICS</h1>
            <p className="text-slate-400">Deep-dive analysis of global road vibration signatures and degradation patterns.</p>
          </div>
          <div className="flex gap-3">
             <div className="glass-morphism px-4 py-2 rounded-lg flex items-center gap-2 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" /> SYSTEM NOMINAL
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
           {/* Primary Magnitude Chart */}
           <div className="md:col-span-2 glass-morphism rounded-3xl p-8 border-white/5 h-[400px]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-sm">
                  <Activity size={18} className="text-neon-blue" /> Vibration Intensity Timeline
                </h3>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorMag" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                      itemStyle={{ color: '#00f2ff' }}
                    />
                    <Area type="monotone" dataKey="magnitude" stroke="#00f2ff" fillOpacity={1} fill="url(#colorMag)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           {/* Distribution Pie */}
           <div className="glass-morphism rounded-3xl p-8 border-white/5 flex flex-col justify-between">
              <h3 className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-sm mb-6">
                <Thermometer size={18} className="text-neon-purple" /> Road Quality Spread
              </h3>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={severityCounts}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {severityCounts.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                 {severityCounts.map(item => (
                   <div key={item.name} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[10px] text-slate-400 uppercase tracking-tighter">{item.name}: {item.value}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Frequency Analysis */}
           <div className="glass-morphism rounded-3xl p-8 border-white/5 h-[350px]">
              <h3 className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-sm mb-8">
                <TrendingUp size={18} className="text-green-400" /> Cumulative Damage Projection
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.slice(-20)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" hide />
                  <Bar dataKey="magnitude" radius={[4, 4, 0, 0]}>
                    {data.slice(-20).map((entry, index) => (
                      <Cell key={index} fill={entry.magnitude > 2.2 ? '#ff0055' : '#bc13fe'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
           </div>

           {/* Risk Summary */}
           <div className="glass-morphism rounded-3xl p-8 border-white/5">
              <h3 className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-sm mb-6">
                <AlertTriangle size={18} className="text-yellow-400" /> Infrastructure Risk Matrix
              </h3>
              <div className="space-y-4">
                 <div className="p-4 bg-neon-red/10 border border-neon-red/20 rounded-2xl flex items-center justify-between">
                    <div>
                       <h4 className="text-neon-red font-bold text-sm">SEVERE HAZARD ALERT</h4>
                       <p className="text-[10px] text-neon-red/70">Continuous magnitude spike detected in Sector 7-G.</p>
                    </div>
                    <div className="text-xl font-black text-neon-red">HIGH</div>
                 </div>
                 <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                    <div>
                       <h4 className="text-white font-bold text-sm">Suspension Stress Index</h4>
                       <p className="text-[10px] text-slate-500">Average G-force impact on standard vehicle components.</p>
                    </div>
                    <div className="text-xl font-black text-white">4.2/10</div>
                 </div>
                 <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                    <div>
                       <h4 className="text-white font-bold text-sm">Repair Urgency Score</h4>
                       <p className="text-[10px] text-slate-500">Predicted time to road failure based on traffic volume.</p>
                    </div>
                    <div className="text-xl font-black text-white">LOW</div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
