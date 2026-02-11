import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency, formatNumber, calculateVictimEquivalent, calculateTreatmentBeds, calculateCounselors } from '../../utils/calculations';

const presets = [
  { name: "Singer's Beresford", value: 40000000 },
  { name: "Karsh's Holmby Hills", value: 68820000 },
  { name: "Karsh Foundation", value: 336000000 },
  { name: "Singer 2024 Donations", value: 66800000 },
  { name: "Paul Singer Net Worth", value: 6700000000 }
];

export default function ComparisonCalculator() {
  const [inputValue, setInputValue] = useState(40000000);

  const victims = calculateVictimEquivalent(inputValue);
  const beds = calculateTreatmentBeds(inputValue);
  const counselors = calculateCounselors(inputValue);

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-toxic-yellow mb-2 text-shadow-glow">Comparison Calculator</h2>
        <p className="text-corruption-grey text-lg">Enter any dollar amount. Converts to equivalents: victim settlements ($10K avg per court docs), treatment beds ($100K per HHS data), counselors ($50K salary).</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="border-2 border-toxic-yellow rounded-lg p-6 bg-void-black">
          <h3 className="text-xl font-bold text-toxic-yellow mb-4">Input</h3>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 bg-void-black border-2 border-corruption-grey rounded text-settlement-white text-xl"
          />
          <div className="mt-4 space-y-2">
            {presets.map((p) => (
              <button
                key={p.name}
                onClick={() => setInputValue(p.value)}
                className="block w-full text-left px-4 py-2 rounded bg-corruption-grey bg-opacity-20 hover:bg-opacity-40 text-corruption-grey text-sm"
              >
                {p.name} ({formatCurrency(p.value)})
              </button>
            ))}
          </div>
        </div>

        <div className="border-2 border-flesh-pink rounded-lg p-6 bg-void-black">
          <h3 className="text-xl font-bold text-flesh-pink mb-4">Results</h3>
          <p className="text-3xl font-bold text-gold-bars mb-4">{formatCurrency(inputValue)} =</p>
          <div className="space-y-4">
            <div className="border border-flesh-pink rounded p-4">
              <p className="text-blood-red font-bold">{formatNumber(victims)} victims</p>
              <p className="text-corruption-grey text-sm">at $10K settlement each</p>
            </div>
            <div className="border border-pharma-blue rounded p-4">
              <p className="text-pharma-blue font-bold">{formatNumber(beds)} treatment beds</p>
              <p className="text-corruption-grey text-sm">at $100K per bed</p>
            </div>
            <div className="border border-toxic-green rounded p-4">
              <p className="text-toxic-green font-bold">{formatNumber(counselors)} counselors</p>
              <p className="text-corruption-grey text-sm">at $50K salary/year</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
