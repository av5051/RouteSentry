import { motion } from "motion/react";
import { ArrowRight, Shield, Activity, Map as MapIcon, Globe, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { MapContainer, TileLayer, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const FAKE_POINTS = [
  { lat: 13.0314, lon: 77.5650, severity: 'severe', magnitude: 2.8 },
  { lat: 13.0350, lon: 77.5690, severity: 'moderate', magnitude: 1.9 },
  { lat: 13.0400, lon: 77.5740, severity: 'excellent', magnitude: 1.2 },
  { lat: 13.0250, lon: 77.5600, severity: 'poor', magnitude: 2.4 },
];

const FeatureCard = ({ icon, title, description, delay = 0 }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.6 }}
    viewport={{ once: true }}
    className="glass-morphism p-8 rounded-2xl relative overflow-hidden group hover:border-neon-blue/50 transition-all duration-500"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      {icon}
    </div>
    <div className="p-3 bg-neon-blue/10 rounded-xl w-fit mb-6 text-neon-blue">
      {icon}
    </div>
    <h3 className="text-xl font-display font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const StatCounter = ({ value, label, sublabel }: any) => (
  <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/5">
    <div className="text-3xl font-display font-extrabold text-neon-blue mb-1">{value}</div>
    <div className="text-white text-xs font-bold uppercase tracking-widest">{label}</div>
    <div className="text-slate-500 text-[10px] mt-1">{sublabel}</div>
  </div>
);

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-cyber-black pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-neon-purple/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 animated-grid opacity-30" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-blue/10 border border-neon-blue/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue"></span>
            </span>
            <span className="text-neon-blue text-[10px] font-bold uppercase tracking-[0.2em]">Next-Gen Infrastructure Protocol</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-extrabold text-white tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40"
          >
            ROUTE SENTRY
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="max-w-2xl mx-auto text-xl text-slate-400 font-light leading-relaxed mb-12"
          >
            Crowdsourced Road Intelligence & Public Safety Infrastructure. Mapping the invisible geometry of dangerous roads through real-time telemetry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link to="/upload" className="px-10 py-5 bg-neon-blue text-black font-display font-bold rounded-xl hover:scale-105 transition-all text-lg flex items-center gap-2 neon-glow-blue shadow-2xl">
              UPLOAD TELEMETRY <ArrowRight size={20} />
            </Link>
            <Link to="/dashboard" className="px-10 py-5 glass-morphism text-white font-display font-bold rounded-xl hover:bg-white/10 transition-all text-lg flex items-center gap-2 border-white/20">
              EXPLORE LIVE MAP <MapIcon size={20} />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            <StatCounter value="12,482" label="Potholes Detected" sublabel="Updated 2m ago" />
            <StatCounter value="842" label="Unsafe Zones" sublabel="Live mitigation active" />
            <StatCounter value="45.2K" label="KM Analyzed" sublabel="Global coverage" />
            <StatCounter value="218" label="Danger Roads" sublabel="Avoidance suggested" />
          </motion.div>
        </div>
      </section>

      {/* Live Map Preview Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="glass-morphism rounded-[2.5rem] overflow-hidden border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] h-[500px] relative group"
          >
             <MapContainer 
              center={[13.0314, 77.5650]} 
              zoom={13} 
              style={{ height: '100%', width: '100%' }}
              zoomControl={false}
              dragging={false}
              scrollWheelZoom={false}
              touchZoom={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              {FAKE_POINTS.map((p, i) => (
                <CircleMarker 
                  key={i}
                  center={[p.lat, p.lon]}
                  radius={p.severity === 'severe' ? 12 : 6}
                  pathOptions={{ 
                    fillColor: p.severity === 'severe' ? '#ff0055' : 
                              p.severity === 'poor' ? '#fb923c' : 
                              p.severity === 'moderate' ? '#facc15' : '#22c55e',
                    color: 'transparent',
                    fillOpacity: 0.8
                  }}
                >
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} />
                </CircleMarker>
              ))}
            </MapContainer>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent pointer-events-none" />
            
            <div className="absolute bottom-10 left-10 right-10 flex flex-col md:flex-row items-end justify-between gap-6 pointer-events-auto">
              <div className="text-left backdrop-blur-md bg-black/40 p-6 rounded-2xl border border-white/10">
                <h3 className="text-white font-display font-bold text-xl mb-2 flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-neon-blue animate-ping" />
                   DEMO_INFRASTRUCTURE_FEED
                </h3>
                <p className="text-slate-400 text-sm max-w-sm">
                  Active monitoring of Sector 7-G. Displaying simulated crowdsourced telemetry points for visualization.
                </p>
              </div>
              <Link to="/dashboard" className="px-8 py-4 bg-neon-blue text-black font-bold rounded-xl shadow-lg neon-glow-blue hover:scale-105 transition-all">
                VIEW GLOBAL LIVE MAP
              </Link>
            </div>

            <div className="absolute top-10 right-10 z-[1000] space-y-2">
               <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-neon-red" />
                  <span className="text-[10px] text-white font-mono uppercase tracking-widest">Severe Hazard Detected</span>
               </div>
               <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                 <span className="text-[10px] text-white font-mono uppercase tracking-widest">System Nominal</span>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative py-32 px-4 bg-gradient-to-b from-transparent to-cyber-gray/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold text-white mb-4">THE PROTOCOL</h2>
            <div className="h-1 w-20 bg-neon-blue mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Globe size={32} />}
              title="Public Accessibility"
              description=" Democratizing road condition data so everyone can travel safer and hold authorities accountable."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Shield size={32} />}
              title="Accident Prevention"
              description="Identifying high-risk vibration zones that lead to vehicle loss of control and mechanical failure."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Zap size={32} />}
              title="Real-time Processing"
              description="Instant analysis of magnitude spikes using our advanced accelerometer-to-infrastructure engine."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Cinematic Callout */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0 bg-neon-blue/5 skew-y-2 translate-y-20 border-y border-neon-blue/10" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-8">
              REPAIR <span className="text-neon-blue">IN THE OPEN</span>.
            </h2>
            <p className="text-xl text-slate-400 mb-12">
              Route Sentry turns every vehicle into a sentinel. By making dangerous infrastructure visible, we force the conversation of repair into the public square.
            </p>
            <Link to="/about" className="text-neon-blue font-bold flex items-center justify-center gap-2 hover:gap-4 transition-all uppercase tracking-widest text-sm">
              Read Our Mission Manifesto <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
