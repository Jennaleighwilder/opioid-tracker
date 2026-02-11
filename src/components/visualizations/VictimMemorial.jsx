import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatNumber } from '../../utils/calculations';

// Sample memorial names (in real app, would be from database)
const sampleNames = [
  'James M.', 'Sarah K.', 'Michael R.', 'Jennifer L.', 'David W.', 'Emily P.', 'Robert T.', 'Amanda S.',
  'Christopher B.', 'Jessica H.', 'Daniel N.', 'Ashley M.', 'Matthew G.', 'Stephanie C.', 'Andrew J.'
];

export default function VictimMemorial() {
  const [deathCount, setDeathCount] = useState(trackerData.deaths.total_cumulative);
  const DEATHS_PER_MINUTE = 0.204;

  useEffect(() => {
    const interval = setInterval(() => {
      setDeathCount(prev => prev + DEATHS_PER_MINUTE);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 text-center">
        <h2 className="text-4xl font-bold text-flesh-pink mb-2 text-shadow-glow">Victim Memorial</h2>
        <p className="text-corruption-grey text-lg">Remember the 1.2 million lives lost to the opioid crisis.</p>
        <p className="text-blood-red font-bold text-2xl mt-4 death-counter">{formatNumber(Math.floor(deathCount))} and counting</p>
      </motion.div>

      <div className="border-2 border-flesh-pink rounded-lg p-8 bg-void-black mb-8">
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
          {sampleNames.map((name, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="text-center p-4 rounded border border-flesh-pink border-opacity-30"
            >
              <span className="text-2xl">🕯️</span>
              <p className="text-flesh-pink font-semibold mt-2">{name}</p>
              <p className="text-corruption-grey text-xs">Never forgotten</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-void-black border-2 border-blood-red rounded-lg">
        <p className="text-settlement-white font-bold mb-2">In Memoriam</p>
        <p className="text-corruption-grey">
          Each dot represents a life lost. Each name a family shattered. CDC data documents 1.2 million opioid-involved deaths. 
          Settlement terms allocated ~90% of state funds to MAT medications. Financial disclosures report $20B wealth increase during the same period. 
          Victim compensation per court settlement documents.
        </p>
      </div>
    </div>
  );
}
