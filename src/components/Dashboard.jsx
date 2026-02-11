import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../data/tracker-data.json';
import { formatCurrency, formatNumber } from '../utils/calculations';

const vizCards = [
  { path: '/death-wealth', icon: '📈', title: 'Deaths vs. Billionaire Wealth', subtitle: 'Watch wealth grow as deaths increase', desc: 'See the undeniable correlation: as more Americans died, billionaire wealth skyrocketed.', color: 'red', impact: 'Proves the connection' },
  { path: '/sankey', icon: '💸', title: 'Follow the $54 Billion', subtitle: 'Where settlement money really went', desc: 'Watch the money flow from settlement through states to MAT drugs to billionaire pockets.', color: 'blue', impact: '$40.5B to drug companies' },
  { path: '/network', icon: '🕸️', title: 'The Corruption Web', subtitle: 'Billionaires → Politicians → Judges', desc: 'See the network of connections between hedge funds, political donations, and Supreme Court justices.', color: 'purple', impact: '$222M in political donations' },
  { path: '/wealth-comparison', icon: '⚖️', title: 'Victims vs. Billionaires', subtitle: 'The wealth gap visualized', desc: 'Compare what victims received ($10K each) to billionaire mansions and jets.', color: 'amber', impact: 'Billionaires got 2,260x more' },
  { path: '/timeline', icon: '📅', title: '28 Years of Extraction', subtitle: '1996-2024 timeline', desc: 'Watch the crisis unfold year by year. See when billionaires swooped and when settlements happened.', color: 'orange', impact: 'Full timeline revealed' },
  { path: '/real-estate-map', icon: '🗺️', title: 'Death Map vs. Mansions', subtitle: 'Where people died vs. where billionaires live', desc: 'See billionaire real estate overlaid on maps showing opioid death rates.', color: 'teal', impact: '$336M in mansions' },
  { path: '/political-corruption', icon: '🏛️', title: 'Political Payoffs', subtitle: 'Donations that bought legislation', desc: 'Track every donation to every politician and the specific laws they passed in return.', color: 'indigo', impact: '8,468% ROI' },
  { path: '/dynasty', icon: '👑', title: 'Billionaire Dynasties', subtitle: 'Generational wealth extraction', desc: 'See how billionaire children and grandchildren will inherit fortunes built from crisis.', color: 'pink', impact: 'Wealth passed to heirs' },
  { path: '/calculator', icon: '🧮', title: 'Lives vs. Luxury', subtitle: 'Convert wealth into lives saved', desc: 'See exactly how many lives could be saved if billionaire wealth funded treatment.', color: 'green', impact: 'Lives/year possible' },
  { path: '/offshore', icon: '🌍', title: 'Offshore Money Network', subtitle: 'Tax havens & shell companies', desc: 'Follow money through Cayman Islands, Delaware, Luxembourg.', color: 'cyan', impact: '$641M offshore, $167M taxes avoided' },
  { path: '/memorial', icon: '🕯️', title: 'Remember the 1.2 Million', subtitle: 'The human cost', desc: 'Memorial wall with personal stories. These are real people who deserved better.', color: 'gray', impact: 'Every life mattered' }
];

const schemeSteps = [
  { step: 1, color: 'red', icon: '💊', title: 'Pharma Creates Crisis', desc: 'Pharmaceutical companies flood America with OxyContin and other opioids. Aggressive marketing. Fake safety claims. 1.2 million Americans die over 28 years.' },
  { step: 2, color: 'blue', icon: '⚖️', title: '$54 Billion Settlement', desc: 'After lawsuits, pharma companies agree to pay $54 billion. Victims get only 9.3% ($5B). States get 84.2% ($45B). But 90% of state money MUST be spent on MAT drugs.' },
  { step: 3, color: 'purple', icon: '🦅', title: 'Hedge Funds Buy Drug Companies', desc: 'Billionaires like Paul Singer, Bruce Karsh, and Howard Marks buy the companies that make MAT drugs at crash prices in 2019. They position themselves to capture settlement money.' },
  { step: 4, color: 'green', icon: '💰', title: 'Settlement Money Flows Back', desc: 'States spend $40.5 billion on MAT drugs. The money flows to Indivior ($16.2B) and Alkermes ($4.05B) — companies now controlled by hedge funds. The billionaires extract hundreds of millions.' },
  { step: 5, color: 'amber', icon: '🏝️', title: 'Offshore & Repeat', desc: 'Profits routed through Cayman Islands ($641M), Luxembourg, and other tax havens. $167M in taxes avoided. Billionaires use profits for political donations ($222M) to ensure laws stay favorable. The cycle continues.' }
];

function SchemeStep({ number, color, icon, title, description }) {
  const colorMap = {
    red: 'from-red-50 to-red-100 border-red-500',
    blue: 'from-blue-50 to-blue-100 border-blue-500',
    purple: 'from-purple-50 to-purple-100 border-purple-500',
    green: 'from-green-50 to-green-100 border-green-500',
    amber: 'from-amber-50 to-amber-100 border-amber-500'
  };
  const numMap = { red: 'bg-red-500', blue: 'bg-blue-500', purple: 'bg-purple-500', green: 'bg-green-500', amber: 'bg-amber-500' };
  return (
    <motion.div
      className={`bg-gradient-to-r ${colorMap[color]} border-4 rounded-2xl p-8`}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex items-start gap-6">
        <div className={`${numMap[color]} text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold flex-shrink-0`}>{number}</div>
        <div className="text-6xl flex-shrink-0">{icon}</div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-label-black mb-3">{title}</h3>
          <p className="text-lg text-label-black leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function VizCard({ path, icon, title, subtitle, desc, color, impact }) {
  const colorMap = {
    red: 'from-red-500 to-red-600',
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    amber: 'from-amber-500 to-amber-600',
    orange: 'from-orange-500 to-orange-600',
    teal: 'from-teal-500 to-teal-600',
    indigo: 'from-indigo-500 to-indigo-600',
    pink: 'from-pink-500 to-pink-600',
    green: 'from-green-500 to-green-600',
    cyan: 'from-cyan-500 to-cyan-600',
    gray: 'from-gray-500 to-gray-600'
  };
  return (
    <Link to={path}>
      <motion.div
        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer h-full border-2 border-gray-200 hover:border-rx-orange overflow-hidden"
        whileHover={{ scale: 1.03, y: -5 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className={`bg-gradient-to-r ${colorMap[color]} text-white p-6`}>
          <div className="text-5xl mb-3">{icon}</div>
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <div className="text-sm opacity-90">{subtitle}</div>
        </div>
        <div className="p-6">
          <p className="text-label-black mb-4 leading-relaxed">{desc}</p>
          <div className={`bg-gradient-to-r ${colorMap[color]} text-white px-4 py-2 rounded-lg text-sm font-bold inline-block`}>💥 {impact}</div>
          <div className="mt-4 text-rx-orange font-bold flex items-center gap-2">Explore This Data <span>→</span></div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function Dashboard() {
  const [deathCounter, setDeathCounter] = useState(0);
  const [wealthCounter, setWealthCounter] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const DEATHS_PER_SECOND = 294 / 86400;
    const WEALTH_PER_SECOND = 20000000000 / (29 * 365.25 * 86400);
    const interval = setInterval(() => {
      const secondsElapsed = (Date.now() - startTime) / 1000;
      setDeathCounter(secondsElapsed * DEATHS_PER_SECOND);
      setWealthCounter(secondsElapsed * WEALTH_PER_SECOND);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-rx-cream to-white">
      {/* HERO */}
      <div className="bg-gradient-to-r from-rx-orange to-warning-orange text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <div className="inline-block bg-white text-rx-orange px-8 py-3 rounded-full text-xl font-bold mb-6 shadow-lg">
              ℞ INVESTIGATIVE DATA JOURNALISM
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              How Billionaires Made<br />
              <span className="text-caution-yellow">$20 BILLION</span><br />
              From the Opioid Crisis
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
              Follow the money from <strong>1.2 million American deaths</strong> through a $54 billion settlement into the pockets of hedge fund billionaires.
            </p>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 max-w-3xl mx-auto text-left">
              <div className="font-bold mb-3">🔍 What This Investigation Reveals:</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>✓ Where settlement money actually went</div>
                <div>✓ Which billionaires profited</div>
                <div>✓ How offshore tax havens were used</div>
                <div>✓ Political corruption connections</div>
                <div>✓ Lives that could have been saved</div>
                <div>✓ How the scheme continues today</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* STORY IN 3 NUMBERS */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-label-black mb-4">The Story in 3 Numbers</h2>
          <p className="text-xl text-center text-clinical-grey mb-12">Everything you need to know starts here</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div className="bg-gradient-to-br from-red-50 to-red-100 border-4 border-red-500 rounded-3xl p-8 text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-6xl mb-4">💀</div>
              <div className="text-5xl font-bold text-red-600 mb-4">1.2M</div>
              <div className="text-2xl font-bold text-red-800 mb-3">Americans Killed</div>
              <div className="text-lg text-red-700 leading-relaxed">By the opioid epidemic from 1996-2024. More than all Americans killed in every war since WW2 combined.</div>
              <div className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">294 deaths EVERY DAY in 2024</div>
            </motion.div>
            <motion.div className="bg-gradient-to-br from-blue-50 to-blue-100 border-4 border-blue-500 rounded-3xl p-8 text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-6xl mb-4">⚖️</div>
              <div className="text-5xl font-bold text-blue-600 mb-4">$54B</div>
              <div className="text-2xl font-bold text-blue-800 mb-3">Settlement Money</div>
              <div className="text-lg text-blue-700 leading-relaxed">Pharmaceutical companies paid this to settle lawsuits. It was supposed to help victims. That's not what happened.</div>
              <div className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold">Where did the money really go? ↓</div>
            </motion.div>
            <motion.div className="bg-gradient-to-br from-amber-50 to-amber-100 border-4 border-amber-500 rounded-3xl p-8 text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-6xl mb-4">💰</div>
              <div className="text-5xl font-bold text-amber-600 mb-4">$20B</div>
              <div className="text-2xl font-bold text-amber-800 mb-3">Billionaire Profit</div>
              <div className="text-lg text-amber-700 leading-relaxed">Hedge fund billionaires built fortunes by buying drug companies, then extracting money from the settlement. It's still happening.</div>
              <div className="mt-4 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-bold">See exactly how they did it ↓</div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* LIVE COUNTERS */}
      <div className="py-16 px-4 bg-gradient-to-br from-rx-orange to-warning-orange">
        <div className="max-w-6xl mx-auto">
          <div className="text-center text-white mb-12">
            <h2 className="text-4xl font-bold mb-4">Watch It Happen in Real-Time</h2>
            <p className="text-xl">These numbers are updating RIGHT NOW as you read this</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div className="bg-white rounded-3xl p-8 shadow-2xl" animate={{ boxShadow: ['0 0 30px rgba(220,20,60,0.4)', '0 0 60px rgba(220,20,60,0.7)', '0 0 30px rgba(220,20,60,0.4)'] }} transition={{ duration: 2, repeat: Infinity }}>
              <div className="flex items-start gap-4 mb-6">
                <div className="text-6xl">💔</div>
                <div>
                  <div className="text-sm text-clinical-grey uppercase tracking-wider mb-1">Deaths Since You Loaded This Page</div>
                  <div className="text-5xl font-bold text-red-600 font-mono">{deathCounter.toFixed(4)}</div>
                </div>
              </div>
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <div className="text-lg text-red-800 font-bold mb-2">What This Means:</div>
                <div className="space-y-2 text-red-700">
                  <div>• <strong>294 people die EVERY DAY</strong> from opioid overdoses</div>
                  <div>• That's <strong>one death every 4.9 minutes</strong></div>
                </div>
              </div>
            </motion.div>
            <motion.div className="bg-white rounded-3xl p-8 shadow-2xl" animate={{ boxShadow: ['0 0 30px rgba(255,215,0,0.4)', '0 0 60px rgba(255,215,0,0.7)', '0 0 30px rgba(255,215,0,0.4)'] }} transition={{ duration: 2, repeat: Infinity }}>
              <div className="flex items-start gap-4 mb-6">
                <div className="text-6xl">💸</div>
                <div>
                  <div className="text-sm text-clinical-grey uppercase tracking-wider mb-1">Billionaire Wealth Gained Since Page Load</div>
                  <div className="text-5xl font-bold text-amber-600 font-mono">${wealthCounter.toFixed(2)}</div>
                </div>
              </div>
              <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
                <div className="text-lg text-amber-800 font-bold mb-2">What This Means:</div>
                <div className="space-y-2 text-amber-700">
                  <div>• <strong>{formatCurrency(trackerData.extraction_summary.billionaire_total_gain)} total</strong> billionaire wealth extracted</div>
                  <div>• That's <strong>~$16,667 per death</strong> on average</div>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="text-center mt-8 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 text-white">
            <div className="text-2xl font-bold mb-2">⚠️ Both numbers keep growing. The crisis continues.</div>
            <div className="text-lg">Keep scrolling to see exactly how billionaires built fortunes from American deaths.</div>
          </div>
        </div>
      </div>

      {/* HOW THE SCHEME WORKS */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-label-black mb-4">How The Scheme Works</h2>
          <p className="text-xl text-center text-clinical-grey mb-12">Follow the money in 5 simple steps</p>
          <div className="space-y-6">
            {schemeSteps.map((s, i) => (
              <div key={i}>
                <SchemeStep number={s.step} color={s.color} icon={s.icon} title={s.title} description={s.desc} />
                {i < schemeSteps.length - 1 && <div className="text-center text-5xl text-gray-300 py-2">↓</div>}
              </div>
            ))}
          </div>
          <div className="mt-12 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-3xl p-8 text-center">
            <div className="text-3xl font-bold mb-4">🔄 This Cycle Is Still Running</div>
            <div className="text-xl max-w-3xl mx-auto">294 people die today. Tomorrow. Every day. While billionaires extract profits and reinvest them in politicians who keep the system exactly as designed.</div>
          </div>
        </div>
      </div>

      {/* EXPLORE THE DATA */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-label-black mb-4">Explore the Complete Investigation</h2>
          <p className="text-xl text-center text-clinical-grey mb-12">11 interactive tools showing exactly how billionaires profited from deaths</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vizCards.map((card, idx) => (
              <motion.div key={card.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
                <VizCard path={card.path} icon={card.icon} title={card.title} subtitle={card.subtitle} desc={card.desc} color={card.color} impact={card.impact} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* KEY PLAYERS */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-rx-orange mb-6">The Key Players</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trackerData.billionaires.map((b, idx) => (
              <motion.div key={b.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }} className="bg-white border-4 border-rx-orange rounded-2xl p-6 shadow-lg">
                <p className="text-xl font-bold text-rx-orange mb-2">{b.name}</p>
                <p className="text-clinical-grey text-sm mb-2">{b.entity}</p>
                <p className="text-2xl font-bold text-wealth-gold">{formatCurrency(b.net_worth_current || b.net_worth_estimate)}</p>
                <p className="text-xs text-clinical-grey mt-2">{b.MAT_connection}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 px-4 bg-gradient-to-br from-rx-orange to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">This Investigation Is Shareable</h2>
          <p className="text-xl md:text-2xl mb-8">Every visualization. Every fact. Share this investigation so more people understand how billionaires profit from American deaths.</p>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8">
            <div className="text-2xl font-bold mb-4">294 more people will die today. And tomorrow. And every day.</div>
            <div className="text-lg">Until enough people see what's really happening.</div>
          </div>
        </div>
      </div>

      <footer className="border-t-4 border-rx-orange pt-8 pb-8 text-center text-clinical-grey bg-white">
        <p>© 2025 The Forgotten Code Research Institute. Data accurate as of February 11, 2025.</p>
        <p className="mt-2 text-rx-orange font-bold">1.2 million deaths. $20 billion extracted. Zero accountability.</p>
      </footer>
    </div>
  );
}
