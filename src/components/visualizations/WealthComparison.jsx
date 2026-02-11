import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency, formatNumber, calculateVictimEquivalent } from '../../utils/calculations';

export default function WealthComparison() {
  const [showAnimation, setShowAnimation] = useState(false);
  const [selectedComparison, setSelectedComparison] = useState('wealth');

  const victimAverage = 10000;
  const billionaires = trackerData.billionaires;

  const wealthComparisons = [
    { name: 'Avg Victim', value: victimAverage, color: '#FFB6C1', type: 'victim' },
    { name: 'Paul Singer', value: billionaires[0].net_worth_current, color: '#FFD700', type: 'billionaire', equals: calculateVictimEquivalent(billionaires[0].net_worth_current) },
    { name: 'Bruce Karsh', value: billionaires[1].net_worth_current, color: '#00FF00', type: 'billionaire', equals: calculateVictimEquivalent(billionaires[1].net_worth_current) },
    { name: 'Howard Marks', value: billionaires[2].net_worth_current, color: '#00FF00', type: 'billionaire', equals: calculateVictimEquivalent(billionaires[2].net_worth_current) }
  ];

  const propertyComparisons = [
    { name: 'Avg Victim Settlement', value: victimAverage, color: '#FFB6C1', type: 'victim' },
    { name: "Singer's Beresford", value: 40000000, color: '#FFD700', type: 'property', equals: 4000, location: 'Central Park West, NYC' },
    { name: "Karsh's Holmby Hills", value: 68820000, color: '#00FF00', type: 'property', equals: 6882, location: 'Los Angeles' },
    { name: "Marks's 740 Park", value: 52500000, color: '#00FF00', type: 'property', equals: 5250, location: 'Manhattan, NYC' }
  ];

  const donationComparisons = [
    { name: 'Avg Victim Settlement', value: victimAverage, color: '#FFB6C1', type: 'victim' },
    { name: "Singer 2024 Donations", value: 66800000, color: '#9400D3', type: 'political', equals: 6680 },
    { name: "Karsh Foundation Assets", value: 336000000, color: '#00FF00', type: 'foundation', equals: 33600 }
  ];

  const comparisonTypes = {
    wealth: { data: wealthComparisons, title: 'Net Worth Comparison' },
    property: { data: propertyComparisons, title: 'Real Estate Comparison' },
    donations: { data: donationComparisons, title: 'Political/Foundation Comparison' }
  };

  const currentData = comparisonTypes[selectedComparison].data;

  const StackedVictimBars = ({ count, billionaireName }) => {
    const barsToShow = Math.min(count, 50);
    const remainder = count - barsToShow;

    return (
      <div className="mt-4 p-4 bg-void-black border-2 border-flesh-pink rounded">
        <p className="text-corruption-grey text-sm mb-2">{billionaireName} = {formatNumber(count)} victims at $10K each</p>
        <div className="flex flex-wrap gap-1">
          {[...Array(barsToShow)].map((_, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.01 }} className="w-2 h-4 bg-flesh-pink" />
          ))}
          {remainder > 0 && <div className="ml-2 text-flesh-pink text-xs">+{formatNumber(remainder)} more</div>}
        </div>
      </div>
    );
  };

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-gold-bars mb-2 text-shadow-glow">Victims vs. Billionaires: The Documented Gap</h2>
        <p className="text-corruption-grey text-lg">Settlement documents show ~$10K average victim compensation. Forbes reports net worth. Property records show holdings. Mathematical comparison for context.</p>
      </motion.div>

      <div className="flex space-x-4 mb-8">
        {Object.keys(comparisonTypes).map(type => (
          <button
            key={type}
            onClick={() => setSelectedComparison(type)}
            className={`px-6 py-3 rounded-lg font-bold transition-all ${selectedComparison === type ? 'bg-blood-red text-settlement-white' : 'bg-corruption-grey text-void-black hover:bg-emergency-orange'}`}
          >
            {comparisonTypes[type].title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="border-2 border-flesh-pink rounded-lg p-6 bg-void-black">
          <h3 className="text-2xl font-bold text-flesh-pink mb-4">👥 Average Victim Settlement</h3>
          <div className="relative h-64">
            <div className="absolute inset-0 flex items-end">
              <motion.div className="w-full bg-flesh-pink rounded-t" initial={{ height: 0 }} animate={{ height: '10%' }} transition={{ duration: 1 }}>
                <div className="p-4">
                  <p className="text-void-black font-bold text-2xl">{formatCurrency(victimAverage)}</p>
                  <p className="text-dried-blood text-sm">One-time payment</p>
                </div>
              </motion.div>
            </div>
          </div>
          <div className="mt-4 text-corruption-grey text-sm space-y-2">
            <p>• Received after years of addiction</p>
            <p>• Must cover: medical debt, lost wages, funeral costs</p>
            <p>• Average overdose death leaves $25K in debt</p>
            <p>• Treatment bed costs $100K - not included</p>
          </div>
        </div>

        <div className="border-2 border-gold-bars rounded-lg p-6 bg-void-black">
          <h3 className="text-2xl font-bold text-gold-bars mb-4">💰 Billionaire Wealth</h3>
          <div className="space-y-4">
            {currentData.filter(d => d.type !== 'victim').map((item, idx) => (
              <motion.div key={item.name} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.2 }} className="border border-corruption-grey rounded p-4 hover:border-gold-bars transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-gold-bars">{item.name}</p>
                    {item.location && <p className="text-xs text-corruption-grey">{item.location}</p>}
                  </div>
                  <p className="text-2xl font-bold text-gold-bars">{formatCurrency(item.value)}</p>
                </div>
                <div className="relative h-8 bg-corruption-grey rounded overflow-hidden">
                  <motion.div className="absolute inset-0 bg-gold-bars" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ delay: idx * 0.2 + 0.5, duration: 1 }} />
                </div>
                {item.equals && (
                  <div className="mt-2 pt-2 border-t border-corruption-grey">
                    <p className="text-emergency-orange font-bold">= {formatNumber(item.equals)} victims at $10K each</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-2 border-blood-red rounded-lg p-6 bg-void-black">
        <h3 className="text-2xl font-bold text-blood-red mb-4">Mathematical Comparison: Settlement Amounts vs. Reported Net Worth</h3>
        <button onClick={() => setShowAnimation(!showAnimation)} className="px-6 py-3 bg-blood-red text-settlement-white rounded-lg font-bold hover:bg-arterial-red transition-colors mb-4">
          {showAnimation ? 'Reset' : 'Show Visual Comparison'}
        </button>
        <AnimatePresence>
          {showAnimation && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-6">
              <StackedVictimBars count={calculateVictimEquivalent(billionaires[0].net_worth_current)} billionaireName="Paul Singer ($6.7B)" />
              <StackedVictimBars count={calculateVictimEquivalent(billionaires[1].net_worth_current)} billionaireName="Bruce Karsh ($2.4B)" />
              <StackedVictimBars count={calculateVictimEquivalent(billionaires[2].net_worth_current)} billionaireName="Howard Marks ($2.2B)" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="stat-card border-flesh-pink">
          <p className="text-xs text-corruption-grey uppercase">Victims Received</p>
          <p className="text-3xl font-bold text-flesh-pink">{formatCurrency(trackerData.settlements.breakdown.victims_direct)}</p>
          <p className="text-sm text-corruption-grey mt-2">Total across all victims</p>
        </div>
        <div className="stat-card border-gold-bars">
          <p className="text-xs text-corruption-grey uppercase">Billionaires Gained</p>
          <p className="text-3xl font-bold text-gold-bars">{formatCurrency(trackerData.extraction_summary.billionaire_total_gain)}</p>
          <p className="text-sm text-corruption-grey mt-2">From the settlement system</p>
        </div>
        <div className="stat-card border-emergency-orange">
          <p className="text-xs text-corruption-grey uppercase">The Ratio</p>
          <p className="text-3xl font-bold text-emergency-orange">4:1</p>
          <p className="text-sm text-corruption-grey mt-2">For every $1 to victims, $4 to billionaires</p>
        </div>
      </div>

      <div className="mt-8 p-6 bg-void-black border-2 border-blood-red rounded-lg">
        <p className="text-settlement-white text-lg font-semibold mb-2">💀 Documented Comparison:</p>
        <p className="text-corruption-grey">
          Forbes reports Singer net worth <span className="text-gold-bars font-bold">$6.7 billion</span>—mathematical equivalent of <span className="text-blood-red font-bold">{formatNumber(670000)} victims</span> at $10,000 settlement average.
          Property records show Karsh Holmby Hills at <span className="text-gold-bars font-bold">$68.82 million</span>—equivalent to <span className="text-blood-red font-bold">{formatNumber(6882)} victims</span>.
          Settlement allocation terms and victim compensation amounts per court documents.
        </p>
      </div>
    </div>
  );
}
