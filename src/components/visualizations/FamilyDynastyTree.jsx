import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency } from '../../utils/calculations';

const dynastyData = [
  { name: 'Paul Singer', entity: 'Elliott', wealth: 6700000000, foundation: null },
  { name: 'Bruce Karsh', entity: 'Oaktree', wealth: 2400000000, foundation: 'Karsh Family Foundation $336M' },
  { name: 'Howard Marks', entity: 'Oaktree', wealth: 2200000000, foundation: null },
  { name: 'Mark Carney', entity: 'Brookfield', wealth: 20000000, foundation: null }
];

export default function FamilyDynastyTree() {
  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-gold-bars mb-2 text-shadow-glow">Family Wealth & Foundations</h2>
        <p className="text-corruption-grey text-lg">Financial disclosures report wealth structures. Foundation assets per IRS 990 filings. Estate transfer patterns documented.</p>
      </motion.div>

      <div className="space-y-6">
        {dynastyData.map((d, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="border-2 border-gold-bars rounded-lg p-6 bg-void-black"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-2xl font-bold text-gold-bars">{d.name}</p>
                <p className="text-corruption-grey">{d.entity}</p>
                {d.foundation && <p className="text-toxic-yellow text-sm mt-2">{d.foundation}</p>}
              </div>
              <p className="text-2xl font-bold text-gold-bars">{formatCurrency(d.wealth)}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-void-black border-2 border-blood-red rounded-lg">
        <p className="text-settlement-white font-bold mb-2">Documented Patterns</p>
        <p className="text-corruption-grey">
          IRS 990 filings show foundation assets. Estate structures permit wealth transfer. 
          Ownership patterns in MAT-related companies continue per SEC disclosures.
        </p>
      </div>
    </div>
  );
}
