import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { collection, query, getDocs, limit, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";
import { LayoutDashboard, Users, FileStack, AlertTriangle, ShieldCheck, Search } from "lucide-react";

export default function AdminPage() {
  const [uploads, setUploads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUploads = async () => {
      const q = query(collection(db, "uploads"), orderBy("createdAt", "desc"), limit(20));
      const snapshot = await getDocs(q);
      setUploads(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    };
    fetchUploads();
  }, []);

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-neon-blue/20 rounded-xl">
                 <LayoutDashboard className="text-neon-blue" />
              </div>
              <h1 className="text-4xl font-display font-black text-white">COMMAND CENTER</h1>
           </div>
           <div className="flex gap-4">
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={16} />
                 <input className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:border-neon-blue outline-none" placeholder="Search Sentinels..." />
              </div>
              <button className="px-4 py-2 bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-xs font-bold rounded-xl hover:bg-neon-blue/20 transition-all">GENERATE KEY</button>
           </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="glass-morphism p-6 rounded-2xl border-white/5">
               <div className="text-slate-500 text-[10px] font-bold uppercase mb-2">Total Packets</div>
               <div className="text-3xl font-display font-bold text-white">4.2M</div>
               <div className="text-green-500 text-[10px] mt-1 font-mono uppercase">+12% vs last week</div>
            </div>
            <div className="glass-morphism p-6 rounded-2xl border-white/5">
               <div className="text-slate-500 text-[10px] font-bold uppercase mb-2">Active Sentinels</div>
               <div className="text-3xl font-display font-bold text-white">1,542</div>
               <div className="text-neon-blue text-[10px] mt-1 font-mono uppercase">98% Connected</div>
            </div>
            <div className="glass-morphism p-6 rounded-2xl border-white/5">
               <div className="text-slate-500 text-[10px] font-bold uppercase mb-2">Review Queue</div>
               <div className="text-3xl font-display font-bold text-white">84</div>
               <div className="text-neon-red text-[10px] mt-1 font-mono uppercase">Action Required</div>
            </div>
            <div className="glass-morphism p-6 rounded-2xl border-white/5">
               <div className="text-slate-500 text-[10px] font-bold uppercase mb-2">System Uptime</div>
               <div className="text-3xl font-display font-bold text-white">99.9%</div>
               <div className="text-slate-400 text-[10px] mt-1 font-mono uppercase">Global Distribution</div>
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
           {/* Telemetry Queue */}
           <div className="lg:col-span-2 glass-morphism rounded-3xl overflow-hidden border-white/5">
               <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm flex items-center gap-2">
                     <FileStack size={18} className="text-neon-blue" /> RECENT INGESTION QUEUE
                  </h3>
                  <button className="text-xs text-neon-blue hover:underline">View All</button>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-white/5 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                           <th className="px-6 py-4">Filename</th>
                           <th className="px-6 py-4">Sentinel ID</th>
                           <th className="px-6 py-4">Points</th>
                           <th className="px-6 py-4">Status</th>
                           <th className="px-6 py-4">Action</th>
                        </tr>
                     </thead>
                     <tbody className="text-xs text-slate-400">
                        {uploads.map((upload) => (
                          <tr key={upload.id} className="border-b border-white/5 hover:bg-white/5 transition-all group">
                             <td className="px-6 py-4 font-mono text-neon-blue">{upload.fileName}</td>
                             <td className="px-6 py-4">{upload.userId.slice(0, 8)}...</td>
                             <td className="px-6 py-4">{upload.pointCount}</td>
                             <td className="px-6 py-4">
                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                                  upload.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-500'
                                }`}>
                                   {upload.status.toUpperCase()}
                                </span>
                             </td>
                             <td className="px-6 py-4">
                                <button className="text-slate-600 group-hover:text-white transition-all">Review</button>
                             </td>
                          </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
           </div>

           {/* Alerts & Tasks */}
           <div className="space-y-6">
              <div className="glass-morphism rounded-3xl p-6 border-white/5">
                 <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <AlertTriangle size={18} className="text-neon-red" /> PRIORITY HAZARDS
                 </h3>
                 <div className="space-y-4">
                    <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                       <div className="w-2 h-2 mt-1.5 rounded-full bg-neon-red animate-pulse" />
                       <div>
                          <p className="text-slate-300 text-xs font-bold">Unconfirmed Spike: Sector 4</p>
                          <p className="text-[10px] text-slate-500 mt-1">Magnitude 4.2g detected by 3 independent sentinels.</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/5 opacity-50">
                       <div className="w-2 h-2 mt-1.5 rounded-full bg-yellow-500" />
                       <div>
                          <p className="text-slate-300 text-xs font-bold">Maintenance Drift: Zone B</p>
                          <p className="text-[10px] text-slate-500 mt-1">Average roughness increased 15% this month.</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="glass-morphism rounded-3xl p-6 border-white/5">
                 <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <ShieldCheck size={18} className="text-green-400" /> MODERATION TASKS
                 </h3>
                 <div className="space-y-3">
                    <button className="w-full text-left p-3 hover:bg-white/5 rounded-xl text-xs text-slate-400 transition-all border border-transparent hover:border-white/5 flex items-center justify-between">
                       Moderate Reporting #402
                       <span className="text-[9px] px-2 py-0.5 bg-neon-blue/10 text-neon-blue rounded">Verify</span>
                    </button>
                    <button className="w-full text-left p-3 hover:bg-white/5 rounded-xl text-xs text-slate-400 transition-all border border-transparent hover:border-white/5 flex items-center justify-between">
                       Approve NGO Access #81
                       <span className="text-[9px] px-2 py-0.5 bg-neon-blue/10 text-neon-blue rounded">Verify</span>
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
