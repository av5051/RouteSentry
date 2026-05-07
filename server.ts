import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import multer from 'multer';
import Papa from 'papaparse';
import cors from 'cors';

const upload = multer({ storage: multer.memoryStorage() });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post('/api/parse-telemetry', upload.single('file'), (req: any, res: any) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const csvData = req.file.buffer.toString('utf8');
    
    // Simple custom parser for the specific format requested:
    // Lat:13.0314 Lon:77.5650 AX:2.12 AY:0.18 AZ:0.22 GPS Fix:YES Sats:09
    
    const lines = csvData.split('\n');
    const results: any[] = [];

    lines.forEach(line => {
      if (!line.trim()) return;
      
      const latMatch = line.match(/Lat:([-0-9.]+)/);
      const lonMatch = line.match(/Lon:([-0-9.]+)/);
      const axMatch = line.match(/AX:([-0-9.]+)/);
      const ayMatch = line.match(/AY:([-0-9.]+)/);
      const azMatch = line.match(/AZ:([-0-9.]+)/);
      
      if (latMatch && lonMatch && axMatch && ayMatch && azMatch) {
        const lat = parseFloat(latMatch[1]);
        const lon = parseFloat(lonMatch[1]);
        const ax = parseFloat(axMatch[1]);
        const ay = parseFloat(ayMatch[1]);
        const az = parseFloat(azMatch[1]);
        
        const magnitude = Math.sqrt(ax*ax + ay*ay + az*az);
        
        let severity = 'excellent';
        if (magnitude > 2.5) severity = 'severe';
        else if (magnitude > 2.2) severity = 'poor';
        else if (magnitude > 1.8) severity = 'moderate';
        
        results.push({
          lat, lon, ax, ay, az, magnitude, severity,
          timestamp: new Date().toISOString()
        });
      }
    });

    res.json({ points: results, count: results.length });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
