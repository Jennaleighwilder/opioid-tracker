import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency } from '../../utils/calculations';

// Simplified property locations (lat/lng approximations for US)
const propertyLocations = {
  'Central Park West, NYC': { lat: 40.78, lng: -73.97, city: 'New York, NY' },
  'NYC': { lat: 40.71, lng: -74.01, city: 'New York, NY' },
  'Los Angeles': { lat: 34.05, lng: -118.24, city: 'Los Angeles, CA' },
  'Hamptons': { lat: 40.98, lng: -72.30, city: 'Hamptons, NY' },
  'Manhattan, NYC': { lat: 40.78, lng: -73.97, city: 'Manhattan, NY' },
  'Ottawa': { lat: 45.42, lng: -75.70, city: 'Ottawa, Canada' }
};

export default function RealEstateMap() {
  const allProperties = trackerData.billionaires.flatMap(b =>
    (b.properties || []).map(p => ({ ...p, owner: b.name, color: b.color }))
  );

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-gold-bars mb-2 text-shadow-glow">Reported Property Holdings</h2>
        <p className="text-corruption-grey text-lg">Properties disclosed in public records and news reports. Holdings accumulated during the documented period.</p>
      </motion.div>

      <div className="bg-void-black border-2 border-gold-bars rounded-lg p-8 mb-8">
        <div className="aspect-video bg-hedge-fund-black rounded flex items-center justify-center text-corruption-grey">
          <div className="text-center">
            <p className="text-4xl mb-4">🗺️</p>
            <p className="text-xl">Property Map</p>
            <p className="text-sm mt-2">NYC • Los Angeles • Hamptons • Ottawa</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allProperties.map((prop, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="border-2 rounded-lg p-6 bg-void-black"
            style={{ borderColor: prop.color || '#FFD700' }}
          >
            <p className="text-lg font-bold text-gold-bars">{prop.name}</p>
            <p className="text-corruption-grey text-sm">{prop.owner}</p>
            <p className="text-settlement-white text-xl mt-2">{formatCurrency(prop.value)}</p>
            <p className="text-corruption-grey text-sm mt-1">{prop.location}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 stat-card border-gold-bars">
        <p className="text-xs text-corruption-grey uppercase">Total Billionaire Real Estate</p>
        <p className="text-3xl font-bold text-gold-bars">
          {formatCurrency(trackerData.billionaires.reduce((sum, b) => sum + (b.real_estate_total || 0), 0))}
        </p>
      </div>
    </div>
  );
}
