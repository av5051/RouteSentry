import { motion } from "motion/react";
import { Terminal, Copy, Check, ChevronRight, Webhook, Box } from "lucide-react";
import { useState } from "react";

const CodeBlock = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative group">
       <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={copy} className="p-2 glass-morphism rounded-lg text-white">
             {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          </button>
       </div>
       <pre className="bg-black/60 p-6 rounded-2xl border border-white/10 overflow-x-auto text-xs font-mono text-neon-blue">
         <code>{code}</code>
       </pre>
    </div>
  );
};

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <header className="mb-20">
          <div className="flex items-center gap-2 text-neon-blue font-mono text-[10px] tracking-[0.4em] uppercase mb-4">
             <Terminal size={14} /> Developer Access
          </div>
          <h1 className="text-5xl font-display font-black text-white mb-6">API PROTOCOL <span className="text-neon-blue opacity-50">v1.2</span></h1>
          <p className="text-slate-400 text-lg font-light max-w-2xl">Integrate Route Sentry live road intelligence into your specialized hardware, civic apps, or autonomous navigation systems.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
           <aside className="md:col-span-1 border-r border-white/10 pr-8 space-y-8">
              <div>
                 <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-4">Endpoints</h3>
                 <ul className="space-y-4 text-xs">
                    <li className="text-neon-blue flex items-center justify-between font-bold">Authentication <ChevronRight size={14} /></li>
                    <li className="text-slate-500 hover:text-white transition-all cursor-pointer flex items-center justify-between">Telemetry Stream <ChevronRight size={14} /></li>
                    <li className="text-slate-500 hover:text-white transition-all cursor-pointer flex items-center justify-between">Hazard Webhooks <ChevronRight size={14} /></li>
                    <li className="text-slate-500 hover:text-white transition-all cursor-pointer flex items-center justify-between">Audit Export <ChevronRight size={14} /></li>
                 </ul>
              </div>
              <div className="p-4 bg-neon-blue/5 border border-neon-blue/20 rounded-xl">
                 <Box size={24} className="text-neon-blue mb-4" />
                 <h4 className="text-white text-[10px] font-bold uppercase mb-1">SDK Coming Soon</h4>
                 <p className="text-[10px] text-slate-500">Official wrappers for Node.js, Python, and C++.</p>
              </div>
           </aside>

           <main className="md:col-span-3 space-y-16">
              <section id="auth">
                 <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-neon-blue/20 rounded-lg flex items-center justify-center text-neon-blue font-bold text-xs font-display">01</div>
                    <h2 className="text-2xl font-display font-bold text-white uppercase tracking-tight">Handshake & Auth</h2>
                 </div>
                 <p className="text-slate-400 text-sm mb-6">All API calls must be authenticated via an X-SENTINEL-KEY header. You can generate this in the Admin Panel.</p>
                 <CodeBlock code={`curl -X GET "https://api.routesentry.org/v1/auth" \\\n  -H "X-SENTINEL-KEY: your_api_secret_key"`} />
              </section>

              <section id="stream">
                 <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-neon-blue/20 rounded-lg flex items-center justify-center text-neon-blue font-bold text-xs font-display">02</div>
                    <h2 className="text-2xl font-display font-bold text-white uppercase tracking-tight">Ingest Protocol</h2>
                 </div>
                 <p className="text-slate-400 text-sm mb-6">Push raw telemetry packets to our real-time analyzer. Each successful ingest will be reflected on the global map within 250ms.</p>
                 <CodeBlock code={`POST /v1/telemetry/ingest\n{\n  "device_id": "sentinel-01x",\n  "streams": [\n    {\n      "lat": 13.0314, "lon": 77.5650,\n      "accel": { "x": 2.12, "y": 0.18, "z": 0.22 },\n      "gps_fix": true\n    }\n  ]\n}`} />
              </section>

              <section id="webhooks">
                 <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-neon-purple/20 rounded-lg flex items-center justify-center text-neon-purple font-bold text-xs font-display">03</div>
                    <h2 className="text-2xl font-display font-bold text-white uppercase tracking-tight">Hazard Webhooks</h2>
                 </div>
                 <p className="text-slate-400 text-sm mb-6">Subscribe to real-time events when a severe road hazard ({`>2.5g`}) is confirmed by multiple sentinels.</p>
                 <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <div className="flex items-center gap-4 text-neon-purple mb-4">
                       <Webhook size={20} />
                       <span className="font-bold text-xs uppercase tracking-widest">EVENT: HAZARD_CONFIRMED</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-mono">Payload: {`{ hazard_id: "H-409", coordinates: [13.03, 77.56], severity: "SEVERE" }`}</p>
                 </div>
              </section>
           </main>
        </div>
      </div>
    </div>
  );
}
