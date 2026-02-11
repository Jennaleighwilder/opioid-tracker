import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency } from '../../utils/calculations';

const taxHavens = [
  { name: 'Cayman Islands', extraction: 641000000, entities: ['NML Capital', 'Oaktree SPVs'] },
  { name: 'Bermuda', extraction: 150000000, entities: ['Brookfield'] },
  { name: 'BVI', extraction: 80000000, entities: ['Elliott BVI Holdings'] }
];

export default function OffshoreGlobe() {
  const offshoreFlow = trackerData.money_flows.find(f => f.id === 'profits_to_offshore');

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-offshore-teal mb-2 text-shadow-glow">Offshore Entity Network</h2>
        <p className="text-corruption-grey text-lg">SEC filings and corporate registries show entities in Cayman, Bermuda, BVI. $641M flows documented. Tax impact estimated at $167M based on publicly available data.</p>
      </motion.div>

      <div className="bg-void-black border-2 border-offshore-teal rounded-lg p-8 mb-8 chart-container">
        <div className="aspect-video bg-hedge-fund-black rounded overflow-hidden relative min-h-[300px]">
          <svg viewBox="0 0 800 400" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Simple world outline */}
            <ellipse cx="400" cy="200" rx="360" ry="170" fill="none" stroke="#006666" strokeWidth="1" opacity="0.3" />
            {/* Continental blobs */}
            <path d="M 120 80 L 280 90 L 320 180 L 240 280 L 80 220 Z" fill="#0d2d2d" stroke="#00CED1" strokeWidth="0.5" opacity="0.6" />
            <path d="M 400 60 L 580 100 L 620 220 L 520 320 L 380 280 Z" fill="#0d2d2d" stroke="#00CED1" strokeWidth="0.5" opacity="0.6" />
            <path d="M 550 200 L 720 180 L 750 300 L 640 340 L 520 280 Z" fill="#0d2d2d" stroke="#00CED1" strokeWidth="0.5" opacity="0.6" />
            {/* Tax haven markers */}
            {[
              { x: 280, y: 220, label: 'Cayman Islands', value: '$641M', r: 18 },
              { x: 420, y: 160, label: 'Bermuda', value: '$150M', r: 14 },
              { x: 520, y: 240, label: 'BVI', value: '$80M', r: 12 }
            ].map((h, i) => (
              <g key={i} className="chart-enter particle-float" style={{ animationDelay: `${i * 0.2}s` }}>
                <circle cx={h.x} cy={h.y} r={h.r} fill="#00CED1" fillOpacity="0.4" stroke="#00CED1" strokeWidth="2" />
                <circle cx={h.x} cy={h.y} r={6} fill="#00CED1" />
                <text x={h.x} y={h.y + h.r + 18} fill="#00CED1" textAnchor="middle" fontSize="13" fontWeight="bold">{h.label}</text>
                <text x={h.x} y={h.y + h.r + 32} fill="#fff" textAnchor="middle" fontSize="11">{h.value}</text>
              </g>
            ))}
          </svg>
          <div className="absolute bottom-4 left-4 right-4 text-center text-corruption-grey text-sm">
            Tax Haven Map — Cayman • Bermuda • BVI | Ugland House: 18,857 entities (public records)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {taxHavens.map((h, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="stat-card border-offshore-teal"
          >
            <p className="text-xs text-corruption-grey uppercase">{h.name}</p>
            <p className="text-2xl font-bold text-offshore-teal">{formatCurrency(h.extraction)}</p>
            <p className="text-sm text-corruption-grey mt-2">{h.entities.join(', ')}</p>
          </motion.div>
        ))}
      </div>

      <div className="stat-card border-blood-red">
        <p className="text-xs text-corruption-grey uppercase">Tax Avoided (Offshore)</p>
        <p className="text-3xl font-bold text-blood-red">{formatCurrency(offshoreFlow?.tax_avoided || 167000000)}</p>
        <p className="text-corruption-grey mt-2">Treatment beds that could have been built: 1,670</p>
      </div>
    </div>
  );
}
