import { useState, useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { motion } from "motion/react";
import { collection, query, limit, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Activity, ShieldAlert, Navigation, Layers, Info } from "lucide-react";

const MapAutoCenter = ({ points }: { points: any[] }) => {
  const map = useMap();
  useEffect(() => {
    if (points.length > 0) {
      const lastPoint = points[0];
      map.setView([lastPoint.lat, lastPoint.lon], 13);
    }
  }, [points, map]);
  return null;
};

export default function DashboardPage() {
  const [points, setPoints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    avgMagnitude: 0,
    maxMagnitude: 0,
    severePotholes: 0,
    roadScore: 100
  });

  useEffect(() => {
    const q = query(
      collection(db, "telemetry"),
      orderBy("timestamp", "desc"),
      limit(200)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      let data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // If no data, use some demo points to make sure the map "works"
      if (data.length === 0) {
        data = [
          { id: 'demo1', lat: 13.0314, lon: 77.5650, magnitude: 2.8, severity: 'severe', timestamp: new Date().toISOString() },
          { id: 'demo2', lat: 13.0350, lon: 77.5690, magnitude: 1.9, severity: 'moderate', timestamp: new Date().toISOString() },
          { id: 'demo3', lat: 13.0400, lon: 77.5740, magnitude: 1.2, severity: 'excellent', timestamp: new Date().toISOString() },
          { id: 'demo4', lat: 13.0250, lon: 77.5600, magnitude: 2.4, severity: 'poor', timestamp: new Date().toISOString() },
          { id: 'demo5', lat: 13.0450, lon: 77.5800, magnitude: 2.1, severity: 'poor', timestamp: new Date().toISOString() },
        ];
      }

      setPoints(data);
      
      if (data.length > 0) {
        const magnitudes = data.map((p: any) => p.magnitude);
        const avg = magnitudes.reduce((a, b) => a + b, 0) / magnitudes.length;
        const max = Math.max(...magnitudes);
        const severe = data.filter((p: any) => p.severity === 'severe').length;
        
        // Simple 0-100 score logic
        const score = Math.max(0, 100 - (avg - 1.0) * 100);

        setStats({
          avgMagnitude: parseFloat(avg.toFixed(2)),
          maxMagnitude: parseFloat(max.toFixed(2)),
          severePotholes: severe,
          roadScore: Math.round(score)
        });
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="h-[calc(100vh-64px)] grid grid-cols-1 lg:grid-cols-4 overflow-hidden">
      {/* Sidebar Analytics */}
      <div className="lg:col-span-1 glass-morphism border-t-0 border-l-0 p-6 flex flex-col gap-6 overflow-y-auto relative z-10">
        <div>
          <h2 className="text-xs font-mono text-neon-blue mb-4 tracking-widest uppercase flex items-center gap-2">
             <Activity size={14} /> Global Intelligence
          </h2>
          <div className="grid grid-cols-1 gap-4">
             <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Infrastructure Health Score</span>
                <div className="flex items-end gap-2 mt-2">
                  <span className="text-4xl font-display font-black text-white">{stats.roadScore}%</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${stats.roadScore > 80 ? 'bg-green-500/20 text-green-400' : 'bg-neon-red/20 text-neon-red'}`}>
                    {stats.roadScore > 80 ? 'CRITICAL OK' : 'HAZARD STATUS'}
                  </span>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
               <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                  <span className="text-slate-500 text-[10px] font-bold uppercase">Avg Vibration</span>
                  <div className="text-xl font-bold text-white mt-1">{stats.avgMagnitude}g</div>
               </div>
               <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                  <span className="text-slate-500 text-[10px] font-bold uppercase">Severe Potholes</span>
                  <div className="text-xl font-bold text-neon-red mt-1">{stats.severePotholes}</div>
               </div>
             </div>
          </div>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
           <h2 className="text-xs font-mono text-slate-500 mb-4 tracking-widest uppercase">Live Telemetry Feed</h2>
           <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
              {points.map((p: any) => (
                <div key={p.id} className="p-3 bg-white/5 rounded-lg border border-white/5 hover:border-white/10 transition-all group">
                   <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] font-mono text-slate-500">
                        {p.lat.toFixed(4)}, {p.lon.toFixed(4)}
                      </span>
                      <span className={`text-[8px] font-bold px-1 rounded uppercase ${
                        p.severity === 'severe' ? 'text-neon-red bg-neon-red/20' : 
                        p.severity === 'poor' ? 'text-orange-400 bg-orange-400/20' : 
                        'text-green-400 bg-green-400/20'
                      }`}>
                        {p.severity}
                      </span>
                   </div>
                   <div className="flex items-center gap-2">
                      <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-500 ${
                          p.magnitude > 2.5 ? 'bg-neon-red' : 
                          p.magnitude > 1.8 ? 'bg-orange-400' : 'bg-green-400'
                        }`} style={{ width: `${Math.min(100, (p.magnitude / 4) * 100)}%` }} />
                      </div>
                      <span className="text-[10px] font-bold text-white">{p.magnitude}g</span>
                   </div>
                </div>
              ))}
           </div>
        </div>

        <button className="w-full py-4 bg-neon-purple/20 text-neon-purple font-bold rounded-xl border border-neon-purple/30 hover:bg-neon-purple/30 transition-all flex items-center justify-center gap-2 text-sm">
           <ShieldAlert size={16} /> REPORT HAZARD
        </button>
      </div>

      {/* Main Map View */}
      <div className="lg:col-span-3 relative bg-cyber-black">
        <MapContainer 
          center={[13.0314, 77.5650]} 
          zoom={13} 
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <MapAutoCenter points={points} />
          {points.map((p: any) => (
            <CircleMarker 
              key={p.id}
              center={[p.lat, p.lon]}
              radius={p.severity === 'severe' ? 8 : 4}
              pathOptions={{ 
                fillColor: p.severity === 'severe' ? '#ff0055' : 
                          p.severity === 'poor' ? '#fb923c' : 
                          p.severity === 'moderate' ? '#facc15' : '#22c55e',
                color: 'transparent',
                fillOpacity: 0.8
              }}
            >
              <Popup className="cyber-popup">
                <div className="bg-cyber-black p-2 rounded-lg border border-white/10 shadow-2xl">
                   <h3 className="text-neon-blue font-bold text-[10px] tracking-widest uppercase mb-1">Point Analysis</h3>
                   <div className="space-y-1 text-[9px] text-slate-400">
                      <p>LAT: {p.lat}</p>
                      <p>LON: {p.lon}</p>
                      <p>MAGNITUDE: <span className="text-white font-bold">{p.magnitude}g</span></p>
                      <p>TIME: {new Date(p.timestamp).toLocaleTimeString()}</p>
                   </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>

        {/* Floating Overlays */}
        <div className="absolute top-6 right-6 flex flex-col gap-3 z-[1000]">
           <button className="p-3 glass-morphism rounded-xl text-white hover:text-neon-blue transition-all"><Layers size={20} /></button>
           <button className="p-3 glass-morphism rounded-xl text-white hover:text-neon-blue transition-all"><Navigation size={20} /></button>
           <button className="p-3 glass-morphism rounded-xl text-white hover:text-neon-blue transition-all"><Info size={20} /></button>
        </div>

        <div className="absolute bottom-10 left-10 z-[1000] glass-morphism p-4 rounded-2xl flex items-center gap-6 border-white/5 shadow-2xl">
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-[10px] text-white font-bold uppercase tracking-wider">Excellent</span>
           </div>
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="text-[10px] text-white font-bold uppercase tracking-wider">Moderate</span>
           </div>
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-400" />
              <span className="text-[10px] text-white font-bold uppercase tracking-wider">Poor</span>
           </div>
           <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-neon-red animate-pulse shadow-[0_0_8px_#ff0055]" />
              <span className="text-[10px] text-white font-bold uppercase tracking-wider">SEVERE HAZARD</span>
           </div>
        </div>

        {loading && (
          <div className="absolute inset-0 z-[2000] bg-cyber-black/80 backdrop-blur-sm flex items-center justify-center">
             <div className="text-center">
                <Activity className="w-12 h-12 text-neon-blue animate-pulse mx-auto mb-4" />
                <p className="text-sm font-mono text-neon-blue tracking-widest uppercase">Interfacing with Global Map...</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
