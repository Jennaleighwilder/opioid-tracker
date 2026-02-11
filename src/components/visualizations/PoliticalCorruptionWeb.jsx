import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency } from '../../utils/calculations';

const corruptionCases = [
  { donor: 'Paul Singer', amount: 66800000, result: 'Alito Alaska trip, no recusal', roi: 8468 },
  { donor: 'PhRMA', amount: 350000000, result: '90% MAT allocation in settlement', roi: 11428 },
  { donor: 'Elliott/Oaktree', amount: 222000000, result: '$18.8B legislative value', roi: 8468 }
];

export default function PoliticalCorruptionWeb() {
  const politicsFlow = trackerData.money_flows.find(f => f.id === 'wealth_to_politics');

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-politician-purple mb-2 text-shadow-glow">Political Corruption Web</h2>
        <p className="text-corruption-grey text-lg">Donations → Legislation. ROI: 8,468%.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="border-2 border-politician-purple rounded-lg p-6 bg-void-black">
          <h3 className="text-xl font-bold text-politician-purple mb-4">Donation Flow</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-corruption-grey">Billionaire Wealth</span>
              <span className="text-gold-bars font-bold">{formatCurrency(politicsFlow?.amount_total || 222000000)}</span>
            </div>
            <div className="w-full h-2 bg-corruption-grey rounded overflow-hidden">
              <div className="h-full bg-politician-purple" style={{ width: '100%' }} />
            </div>
            <div className="flex justify-between">
              <span className="text-corruption-grey">Political Donations</span>
              <span className="text-politician-purple font-bold">{formatCurrency(222000000)}</span>
            </div>
            <div className="flex justify-between mt-4">
              <span className="text-corruption-grey">Return Value</span>
              <span className="text-emergency-orange font-bold">{formatCurrency(18800000000)}</span>
            </div>
          </div>
        </div>

        <div className="border-2 border-blood-red rounded-lg p-6 bg-void-black">
          <h3 className="text-xl font-bold text-blood-red mb-4">Key Corruption Cases</h3>
          <div className="space-y-4">
            {corruptionCases.map((c, idx) => (
              <div key={idx} className="border border-corruption-grey rounded p-4">
                <p className="text-gold-bars font-bold">{c.donor}</p>
                <p className="text-corruption-grey text-sm">{formatCurrency(c.amount)} donated</p>
                <p className="text-settlement-white text-sm mt-1">{c.result}</p>
                <p className="text-emergency-orange text-sm mt-1">ROI: {c.roi.toLocaleString()}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stat-card border-politician-purple">
        <p className="text-xs text-corruption-grey uppercase">Political ROI</p>
        <p className="text-4xl font-bold text-politician-purple">8,468%</p>
        <p className="text-corruption-grey mt-2">For every $1 donated, $84.68 in legislative value returned</p>
      </div>
    </div>
  );
}
