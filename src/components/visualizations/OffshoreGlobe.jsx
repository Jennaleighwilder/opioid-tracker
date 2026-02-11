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

      <div className="bg-void-black border-2 border-offshore-teal rounded-lg p-8 mb-8">
        <div className="aspect-video bg-hedge-fund-black rounded flex items-center justify-center text-corruption-grey">
          <div className="text-center">
            <p className="text-6xl mb-4">🌐</p>
            <p className="text-xl">Tax Haven Map</p>
            <p className="text-offshore-teal mt-2">Cayman • Bermuda • BVI</p>
            <p className="text-blood-red mt-4">Ugland House: 18,857 entities registered per public records</p>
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
