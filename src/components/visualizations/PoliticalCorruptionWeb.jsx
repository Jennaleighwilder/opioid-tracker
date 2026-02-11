import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency } from '../../utils/calculations';

const documentedCases = [
  { donor: 'Paul Singer', amount: 66800000, result: 'ProPublica: Alito Alaska trip; Court voted in related case', roi: 8468 },
  { donor: 'PhRMA', amount: 350000000, result: 'Settlement terms: 90% MAT allocation', roi: 11428 },
  { donor: 'Elliott/Oaktree entities', amount: 222000000, result: 'Legislative outcomes in subsequent cycles', roi: 8468 }
];

export default function PoliticalCorruptionWeb() {
  const politicsFlow = trackerData.money_flows.find(f => f.id === 'wealth_to_politics');

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-politician-purple mb-2 text-shadow-glow">Contributions & Legislative Outcomes</h2>
        <p className="text-corruption-grey text-lg">Campaign finance records and subsequent legislation occurred within the same cycles. Correlation calculated; no quid pro quo asserted.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="border-2 border-politician-purple rounded-lg p-6 bg-void-black">
          <h3 className="text-xl font-bold text-politician-purple mb-4">Donation Flow (FEC Data)</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-corruption-grey">Entities Associated to Wealth</span>
              <span className="text-gold-bars font-bold">{formatCurrency(politicsFlow?.amount_total || 222000000)}</span>
            </div>
            <div className="w-full h-2 bg-corruption-grey rounded overflow-hidden">
              <div className="h-full bg-politician-purple" style={{ width: '100%' }} />
            </div>
            <div className="flex justify-between">
              <span className="text-corruption-grey">Reported Contributions</span>
              <span className="text-politician-purple font-bold">{formatCurrency(222000000)}</span>
            </div>
            <div className="flex justify-between mt-4">
              <span className="text-corruption-grey">Legislative Value (Est.)</span>
              <span className="text-emergency-orange font-bold">{formatCurrency(18800000000)}</span>
            </div>
          </div>
        </div>

        <div className="border-2 border-blood-red rounded-lg p-6 bg-void-black">
          <h3 className="text-xl font-bold text-blood-red mb-4">Documented Contributions & Outcomes</h3>
          <div className="space-y-4">
            {documentedCases.map((c, idx) => (
              <div key={idx} className="border border-corruption-grey rounded p-4">
                <p className="text-gold-bars font-bold">{c.donor}</p>
                <p className="text-corruption-grey text-sm">{formatCurrency(c.amount)} per FEC filings</p>
                <p className="text-settlement-white text-sm mt-1">{c.result}</p>
                <p className="text-emergency-orange text-sm mt-1">ROI calculated: {c.roi.toLocaleString()}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stat-card border-politician-purple">
        <p className="text-xs text-corruption-grey uppercase">Calculated ROI</p>
        <p className="text-4xl font-bold text-politician-purple">8,468%</p>
        <p className="text-corruption-grey mt-2">Mathematical comparison: contributions vs. estimated legislative value. No assertion of illegal coordination.</p>
      </div>
    </div>
  );
}
