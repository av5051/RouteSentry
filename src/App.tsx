import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Activity, 
  Map as MapIcon, 
  Upload, 
  BarChart3, 
  ShieldAlert, 
  Info, 
  Settings, 
  FileCode, 
  Monitor, 
  Menu, 
  X,
  LayoutDashboard
} from "lucide-react";

// Pages (to be implemented)
import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import UploadPage from "./pages/UploadPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import RiskPage from "./pages/RiskPage";
import AboutPage from "./pages/AboutPage";
import InfrastructurePage from "./pages/InfrastructurePage";
import ApiDocsPage from "./pages/ApiDocsPage";
import AdminPage from "./pages/AdminPage";
import MonitoringPage from "./pages/MonitoringPage";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Live Map", path: "/dashboard", icon: <MapIcon size={20} /> },
    { name: "Upload", path: "/upload", icon: <Upload size={20} /> },
    { name: "Analytics", path: "/analytics", icon: <BarChart3 size={20} /> },
    { name: "Risk Index", path: "/risk", icon: <ShieldAlert size={20} /> },
    { name: "Infrastructure", path: "/infrastructure", icon: <Activity size={20} /> },
    { name: "Monitoring", path: "/monitoring", icon: <Monitor size={20} /> },
    { name: "API", path: "/docs", icon: <FileCode size={20} /> },
    { name: "Admin", path: "/admin", icon: <LayoutDashboard size={20} /> },
    { name: "Mission", path: "/about", icon: <Info size={20} /> },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-morphism border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-neon-blue/20 rounded-lg group-hover:bg-neon-blue/40 transition-colors">
                <Activity className="text-neon-blue" />
              </div>
              <span className="font-display font-bold text-xl tracking-tighter text-white">ROUTE SENTRY</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.slice(0, 5).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    location.pathname === item.path 
                      ? "text-neon-blue bg-neon-blue/10" 
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="h-6 w-px bg-white/10 mx-2" />
              <Link 
                to="/dashboard" 
                className="bg-neon-blue text-black px-4 py-2 rounded-full text-xs font-bold hover:brightness-110 transition-all neon-glow-blue"
              >
                LIVE DASHBOARD
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass-morphism border-none mt-1 p-4 absolute w-full"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate cinematic loading
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen bg-cyber-black flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 animated-grid opacity-20" />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 border-2 border-neon-blue/20 border-t-neon-blue rounded-full relative z-10"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center z-10"
        >
          <h2 className="font-display font-bold text-neon-blue tracking-widest text-lg mb-2 uppercase">Route Sentry</h2>
          <p className="text-slate-400 font-mono text-xs animate-pulse">ANALYZING INFRASTRUCTURE TELEMETRY...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-cyber-black selection:bg-neon-blue/30 selection:text-white">
        <Navigation />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/risk" element={<RiskPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/infrastructure" element={<InfrastructurePage />} />
            <Route path="/docs" element={<ApiDocsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/monitoring" element={<MonitoringPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
