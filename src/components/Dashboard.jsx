import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../data/tracker-data.json';
import { formatCurrency, formatNumber } from '../utils/calculations';

const vizCards = [
  { path: '/death-wealth', icon: '📈', title: 'Death-Wealth Correlation', desc: 'Deaths vs billionaire wealth over time', color: 'border-blood-red' },
  { path: '/sankey', icon: '💰', title: 'Money Flow (Sankey)', desc: '$54B settlement → MAT → billionaires', color: 'border-gold-bars' },
  { path: '/network', icon: '🕸️', title: 'Corruption Network', desc: 'Board interlocks, LLCs, shell companies', color: 'border-corruption-grey' },
  { path: '/wealth-comparison', icon: '⚖️', title: 'Wealth Comparison', desc: 'One mansion = 6,882 victims', color: 'border-flesh-pink' },
  { path: '/timeline', icon: '📅', title: 'Timeline', desc: 'Crisis events, vulture swoops, settlements', color: 'border-emergency-orange' },
  { path: '/real-estate-map', icon: '🗺️', title: 'Real Estate Map', desc: 'Billionaire properties across the US', color: 'border-pharma-blue' },
  { path: '/political-corruption', icon: '🏛️', title: 'Political Corruption Web', desc: 'Donations → legislation ROI', color: 'border-politician-purple' },
  { path: '/dynasty', icon: '👨‍👩‍👧‍👦', title: 'Family Dynasty Tree', desc: 'Singer, Karsh, Marks succession', color: 'border-gold-bars' },
  { path: '/calculator', icon: '🧮', title: 'Comparison Calculator', desc: 'Custom wealth-to-victims math', color: 'border-toxic-yellow' },
  { path: '/offshore', icon: '🌐', title: 'Offshore Globe', desc: 'Cayman, Bermuda tax havens', color: 'border-offshore-teal' },
  { path: '/memorial', icon: '🕯️', title: 'Victim Memorial', desc: 'Remember the 1.2M dead', color: 'border-flesh-pink' }
];

export default function Dashboard() {
  const [deathCount, setDeathCount] = useState(trackerData.deaths.total_cumulative);
  const [wealthGain, setWealthGain] = useState(trackerData.extraction_summary.billionaire_total_gain);

  useEffect(() => {
    const deathInterval = setInterval(() => {
      setDeathCount(prev => prev + 0.2);
    }, 1000);
    const wealthInterval = setInterval(() => {
      setWealthGain(prev => prev + 52054);
    }, 1000);
    return () => {
      clearInterval(deathInterval);
      clearInterval(wealthInterval);
    };
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-blood-red mb-4 text-shadow-glow">
          THE OPIOID PROFITEERING TRACKER
        </h1>
        <p className="text-xl text-corruption-grey mb-2">
          How $54 Billion in "Justice" Became $20 Billion in Billionaire Wealth Extraction
        </p>
        <p className="text-sm text-emergency-orange">
          A Live Investigation by The Forgotten Code Research Institute
        </p>
      </motion.header>

      {/* Live Counters */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16"
      >
        <div className="stat-card border-blood-red text-center">
          <p className="text-4xl mb-2">☠️</p>
          <p className="text-3xl font-bold text-blood-red death-counter">{formatNumber(Math.floor(deathCount))}</p>
          <p className="text-corruption-grey text-sm uppercase mt-2">Total Deaths</p>
        </div>
        <div className="stat-card border-gold-bars text-center">
          <p className="text-4xl mb-2">💰</p>
          <p className="text-3xl font-bold text-gold-bars wealth-counter">{formatCurrency(wealthGain)}</p>
          <p className="text-corruption-grey text-sm uppercase mt-2">Billionaire Gain</p>
        </div>
        <div className="stat-card border-emergency-orange text-center">
          <p className="text-4xl mb-2">📊</p>
          <p className="text-3xl font-bold text-emergency-orange">$54B</p>
          <p className="text-corruption-grey text-sm uppercase mt-2">Settlement Total</p>
        </div>
        <div className="stat-card border-flesh-pink text-center">
          <p className="text-4xl mb-2">⚖️</p>
          <p className="text-3xl font-bold text-flesh-pink">4:1</p>
          <p className="text-corruption-grey text-sm uppercase mt-2">Extraction Ratio</p>
        </div>
      </motion.div>

      {/* Visualization Grid */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-blood-red mb-8">Explore the Visualizations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vizCards.map((card, idx) => (
            <motion.div
              key={card.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                to={card.path}
                className={`block p-6 rounded-lg border-2 ${card.color} bg-void-black hover:bg-hedge-fund-black transition-all duration-300`}
              >
                <span className="text-4xl mb-4 block">{card.icon}</span>
                <h3 className="text-xl font-bold text-settlement-white mb-2">{card.title}</h3>
                <p className="text-corruption-grey text-sm">{card.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How The Scheme Works */}
      <div className="border-2 border-blood-red rounded-lg p-8 bg-hedge-fund-black mb-16">
        <h3 className="text-3xl font-bold text-blood-red mb-6">How The Scheme Works</h3>
        <div className="space-y-4 text-corruption-grey">
          {[
            { step: 1, title: 'Crisis Created', desc: 'Purdue, Teva, J&J flood market with opioids. Make $65B in profits. 1.2M die.' },
            { step: 2, title: 'Forced Settlements', desc: 'Companies sued, forced to pay $54B. But they declare bankruptcy, stock crashes 98%.' },
            { step: 3, title: 'Vultures Swoop', desc: 'Elliott, Oaktree, Sarissa buy crashed stocks for pennies. Take board control.' },
            { step: 4, title: 'Money Channeled', desc: '$54B settlement allocated. PhRMA lobbies: "Spend 90% on MAT medications, not treatment beds."' },
            { step: 5, title: 'Profits Extracted', desc: '$40.5B flows to MAT drugs made by companies vultures now control. Billions in profits.' },
            { step: 6, title: 'Laundered Offshore', desc: 'Profits routed through Cayman Islands. Tax rate: <5%. Billions extracted tax-free.' },
            { step: 7, title: 'System Captured', desc: '$222M in political donations. ROI: 8,468%. Laws written to keep cycle going forever.' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-start space-x-4">
              <span className="text-3xl">{idx + 1}️⃣</span>
              <div>
                <p className="text-settlement-white font-bold">{item.title}</p>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Player Cards */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-blood-red mb-6">The Key Players</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trackerData.billionaires.map((b, idx) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="border-2 rounded-lg p-6 bg-void-black"
              style={{ borderColor: b.color }}
            >
              <p className="text-2xl font-bold mb-2" style={{ color: b.color }}>{b.name}</p>
              <p className="text-corruption-grey text-sm mb-2">{b.entity}</p>
              <p className="text-xl font-bold text-gold-bars">{formatCurrency(b.net_worth_current || b.net_worth_estimate)}</p>
              <p className="text-xs text-corruption-grey mt-2">{b.MAT_connection}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <footer className="border-t-2 border-blood-red pt-8 text-center text-corruption-grey text-sm">
        <p>© 2025 The Forgotten Code Research Institute. Data accurate as of February 11, 2025.</p>
        <p className="mt-2 text-blood-red font-bold">1.2 million deaths. $20 billion extracted. Zero accountability.</p>
      </footer>
    </div>
  );
}
