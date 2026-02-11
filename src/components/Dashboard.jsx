import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../data/tracker-data.json';
import { formatCurrency, formatNumber } from '../utils/calculations';

const vizCards = [
  { path: '/death-wealth', icon: '📈', title: 'Deaths vs. Billionaire Wealth', subtitle: 'Correlation observed over time', desc: 'Public records show a correlation: as opioid-related deaths increased, financial disclosures report growth in hedge fund principals\' net worth during the same period.', color: 'red', impact: 'Correlation observed' },
  { path: '/sankey', icon: '💸', title: 'Follow the $54 Billion', subtitle: 'Where settlement money was allocated', desc: 'According to court settlements and state disbursement records, trace the flow from settlement funds through state MAT spending to companies with disclosed hedge fund ownership.', color: 'blue', impact: '$40.5B to MAT drug companies' },
  { path: '/network', icon: '🕸️', title: 'Ownership & Donation Network', subtitle: 'Entities, contributions, and judicial connections', desc: 'SEC filings and campaign finance databases show connections between hedge funds, political contributions, and entities associated with the judiciary.', color: 'purple', impact: '$222M in campaign contributions' },
  { path: '/wealth-comparison', icon: '⚖️', title: 'Victims vs. Billionaires', subtitle: 'The wealth gap visualized', desc: 'Compare victim compensation amounts from settlement documents ($10K average) to net worth figures reported in Forbes and property records.', color: 'amber', impact: 'Disparity documented' },
  { path: '/timeline', icon: '📅', title: '28 Years of Key Events', subtitle: '1996-2024 timeline', desc: 'Public records show the sequence of events: corporate actions, settlements, and ownership changes that occurred during the opioid crisis period.', color: 'orange', impact: 'Full timeline documented' },
  { path: '/real-estate-map', icon: '🗺️', title: 'Death Rates vs. Property Holdings', subtitle: 'Geographic associations', desc: 'Property records and CDC overdose mortality data show geographic patterns. Assets listed in public filings.', color: 'teal', impact: '$336M in disclosed real estate' },
  { path: '/political-corruption', icon: '🏛️', title: 'Contributions & Legislative Outcomes', subtitle: 'Campaign finance and subsequent legislation', desc: 'Campaign contribution records and subsequent legislative actions occurred within the same legislative cycles. Data suggests correlation.', color: 'indigo', impact: '8,468% ROI calculated' },
  { path: '/dynasty', icon: '👑', title: 'Family Wealth & Foundations', subtitle: 'Generational wealth and foundation assets', desc: 'Financial disclosures report foundation assets and family wealth structures. Projections based on publicly reported data.', color: 'pink', impact: 'Wealth transfer documented' },
  { path: '/calculator', icon: '🧮', title: 'Lives vs. Luxury', subtitle: 'Convert wealth into treatment equivalents', desc: 'Compare dollar amounts to treatment bed costs and counselor salaries based on HHS and industry data.', color: 'green', impact: 'Treatment equivalents calculable' },
  { path: '/offshore', icon: '🌍', title: 'Offshore Entity Network', subtitle: 'Tax havens and shell companies', desc: 'SEC filings and corporate registries show entities in Cayman Islands, Delaware, Luxembourg. Tax implications estimated from public data.', color: 'cyan', impact: '$641M offshore; $167M tax impact estimated' },
  { path: '/memorial', icon: '🕯️', title: 'Remember the 1.2 Million', subtitle: 'The human cost', desc: 'Memorial honoring lives lost. CDC data documents 1.2 million opioid-involved deaths. These are real people who deserved better.', color: 'gray', impact: 'Every life mattered' }
];

const financialSteps = [
  { step: 1, color: 'red', icon: '💊', title: 'Crisis Period', desc: 'Court settlements and CDC mortality data document the opioid epidemic from 1996-2024. Pharmaceutical companies faced litigation. Marketing practices were subject to regulatory scrutiny. 1.2 million Americans died from opioid-involved overdoses during this period, according to CDC WONDER database.' },
  { step: 2, color: 'blue', icon: '⚖️', title: '$54 Billion Settlement', desc: 'According to court settlements, pharmaceutical companies agreed to pay approximately $54 billion. Settlement documents show victims received approximately 9.3% ($5B). States received approximately 84.2% ($45B). Settlement terms allocated approximately 90% of state funds to MAT medication spending.' },
  { step: 3, color: 'purple', icon: '🦅', title: 'Hedge Fund Ownership Stakes', desc: 'SEC filings and financial disclosures indicate hedge funds acquired ownership stakes in companies producing medication-assisted treatment drugs during the same period states began distributing settlement funds. Paul Singer, Bruce Karsh, and Howard Marks are publicly reported as principals of entities with such holdings.' },
  { step: 4, color: 'green', icon: '💰', title: 'Settlement Funds Flow to MAT', desc: 'State disbursement records show approximately $40.5 billion allocated to MAT medications. Financial filings indicate flows to Indivior ($16.2B) and Alkermes ($4.05B)—companies with disclosed hedge fund ownership. Financial disclosures report substantial gains for fund principals during this period.' },
  { step: 5, color: 'amber', icon: '🏝️', title: 'Offshore Entities & Contributions', desc: 'Corporate registries show entities in Cayman Islands, Luxembourg, and other jurisdictions. Tax impact estimated at $167M based on publicly available data. Campaign finance databases report $222M in political contributions from associated entities. Legislative outcomes occurred in subsequent periods.' }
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
          <div className={`bg-gradient-to-r ${colorMap[color]} text-white px-4 py-2 rounded-lg text-sm font-bold inline-block`}>📊 {impact}</div>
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
              $20 Billion in Hedge Fund Wealth<br />
              <span className="text-caution-yellow">During the Opioid Crisis</span><br />
              Period
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
              Public records show money flows from a <strong>$54 billion settlement</strong>—announced following 1.2 million American deaths documented in CDC data—through state MAT allocations to companies with disclosed hedge fund ownership.
            </p>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 max-w-3xl mx-auto text-left">
              <div className="font-bold mb-3">🔍 What This Analysis Documents:</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>✓ Where settlement funds were allocated</div>
                <div>✓ Net worth changes reported in financial disclosures</div>
                <div>✓ Offshore entity structures in public filings</div>
                <div>✓ Campaign contributions and legislative timing</div>
                <div>✓ Treatment capacity estimates vs. actual spending</div>
                <div>✓ The financial structure continues to operate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* STORY IN 3 NUMBERS */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-label-black mb-4">The Story in 3 Numbers</h2>
          <p className="text-xl text-center text-clinical-grey mb-12">Documented in public records</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div className="bg-gradient-to-br from-red-50 to-red-100 border-4 border-red-500 rounded-3xl p-8 text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-6xl mb-4">💀</div>
              <div className="text-5xl font-bold text-red-600 mb-4">1.2M</div>
              <div className="text-2xl font-bold text-red-800 mb-3">Americans Lost</div>
              <div className="text-lg text-red-700 leading-relaxed">CDC WONDER database documents opioid-involved deaths from 1996-2024. A human toll greater than all U.S. combat deaths since World War II.</div>
              <div className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">294 deaths per day in 2024 (CDC data)</div>
            </motion.div>
            <motion.div className="bg-gradient-to-br from-blue-50 to-blue-100 border-4 border-blue-500 rounded-3xl p-8 text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-6xl mb-4">⚖️</div>
              <div className="text-5xl font-bold text-blue-600 mb-4">$54B</div>
              <div className="text-2xl font-bold text-blue-800 mb-3">Settlement Total</div>
              <div className="text-lg text-blue-700 leading-relaxed">Court settlements show pharmaceutical companies agreed to pay approximately $54 billion. Settlement terms allocated funds to victims and states. Distribution records document where funds went.</div>
              <div className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold">Trace the allocation ↓</div>
            </motion.div>
            <motion.div className="bg-gradient-to-br from-amber-50 to-amber-100 border-4 border-amber-500 rounded-3xl p-8 text-center" whileHover={{ scale: 1.05 }}>
              <div className="text-6xl mb-4">💰</div>
              <div className="text-5xl font-bold text-amber-600 mb-4">$20B</div>
              <div className="text-2xl font-bold text-amber-800 mb-3">Wealth Increase Documented</div>
              <div className="text-lg text-amber-700 leading-relaxed">Forbes and financial disclosures report net worth growth for hedge fund principals during the period settlement funds flowed to MAT companies they held stakes in. Correlation observed.</div>
              <div className="mt-4 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-bold">See the documented flow ↓</div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* LIVE COUNTERS */}
      <div className="py-16 px-4 bg-gradient-to-br from-rx-orange to-warning-orange">
        <div className="max-w-6xl mx-auto">
          <div className="text-center text-white mb-12">
            <h2 className="text-4xl font-bold mb-4">Real-Time Projections</h2>
            <p className="text-xl">Based on CDC mortality rates and financial disclosure trends</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div className="bg-white rounded-3xl p-8 shadow-2xl" animate={{ boxShadow: ['0 0 30px rgba(220,20,60,0.4)', '0 0 60px rgba(220,20,60,0.7)', '0 0 30px rgba(220,20,60,0.4)'] }} transition={{ duration: 2, repeat: Infinity }}>
              <div className="flex items-start gap-4 mb-6">
                <div className="text-6xl">💔</div>
                <div>
                  <div className="text-sm text-clinical-grey uppercase tracking-wider mb-1">Estimated Deaths Since Page Load</div>
                  <div className="text-5xl font-bold text-red-600 font-mono">{deathCounter.toFixed(4)}</div>
                </div>
              </div>
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <div className="text-lg text-red-800 font-bold mb-2">What CDC Data Shows:</div>
                <div className="space-y-2 text-red-700">
                  <div>• <strong>294 opioid-involved deaths per day</strong> (2024 CDC rate)</div>
                  <div>• Approximately <strong>one death every 4.9 minutes</strong></div>
                </div>
              </div>
            </motion.div>
            <motion.div className="bg-white rounded-3xl p-8 shadow-2xl" animate={{ boxShadow: ['0 0 30px rgba(255,215,0,0.4)', '0 0 60px rgba(255,215,0,0.7)', '0 0 30px rgba(255,215,0,0.4)'] }} transition={{ duration: 2, repeat: Infinity }}>
              <div className="flex items-start gap-4 mb-6">
                <div className="text-6xl">💸</div>
                <div>
                  <div className="text-sm text-clinical-grey uppercase tracking-wider mb-1">Estimated Wealth Increase (Projected)</div>
                  <div className="text-5xl font-bold text-amber-600 font-mono">${wealthCounter.toFixed(2)}</div>
                </div>
              </div>
              <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
                <div className="text-lg text-amber-800 font-bold mb-2">What Financial Disclosures Report:</div>
                <div className="space-y-2 text-amber-700">
                  <div>• <strong>{formatCurrency(trackerData.extraction_summary.billionaire_total_gain)} total</strong> net worth increase during settlement period</div>
                  <div>• Ratio of ~$16,667 per death (mathematical comparison only)</div>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="text-center mt-8 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 text-white">
            <div className="text-2xl font-bold mb-2">⚠️ Both trends continue. The crisis persists.</div>
            <div className="text-lg">Explore the documented financial structure below.</div>
          </div>
        </div>
      </div>

      {/* HOW THE FINANCIAL STRUCTURE WORKS */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-label-black mb-4">The Financial Structure Documented</h2>
          <p className="text-xl text-center text-clinical-grey mb-12">Follow the money in 5 steps, per public records</p>
          <div className="space-y-6">
            {financialSteps.map((s, i) => (
              <div key={i}>
                <SchemeStep number={s.step} color={s.color} icon={s.icon} title={s.title} description={s.desc} />
                {i < financialSteps.length - 1 && <div className="text-center text-5xl text-gray-300 py-2">↓</div>}
              </div>
            ))}
          </div>
          <div className="mt-12 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-3xl p-8 text-center">
            <div className="text-3xl font-bold mb-4">🔄 This Structure Continues to Operate</div>
            <div className="text-xl max-w-3xl mx-auto">294 people die today. Tomorrow. Every day. CDC data documents ongoing mortality. Financial disclosures show the allocation structure remains in place.</div>
          </div>
        </div>
      </div>

      {/* EXPLORE THE DATA */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-label-black mb-4">Explore the Complete Analysis</h2>
          <p className="text-xl text-center text-clinical-grey mb-12">11 interactive tools documenting observed relationships and timelines</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vizCards.map((card, idx) => (
              <motion.div key={card.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
                <VizCard path={card.path} icon={card.icon} title={card.title} subtitle={card.subtitle} desc={card.desc} color={card.color} impact={card.impact} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* KEY FIGURES (from public records) */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-rx-orange mb-6">Key Figures (Public Records)</h3>
          <p className="text-clinical-grey mb-6">Net worth and entity affiliations per Forbes and SEC filings. MAT connections per ownership disclosures.</p>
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

      {/* SOURCES & METHODOLOGY */}
      <div className="py-16 px-4 bg-amber-50 border-t-4 border-amber-500">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-label-black mb-8">Sources & Methodology</h2>
          <div className="space-y-6 text-label-black">
            <div>
              <h4 className="font-bold text-lg mb-2">Mortality Data</h4>
              <p>CDC WONDER database, overdose mortality by year. Counts include opioid-involved deaths as classified by cause-of-death codes.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2">Settlement Documents</h4>
              <p>Publicly announced court settlement amounts and allocation terms. State disbursement reports where available.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2">Ownership & Financial Disclosures</h4>
              <p>SEC filings, 13F disclosures, ownership stakes. Forbes billionaire rankings. No assertion of control or liability.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2">Campaign Finance</h4>
              <p>Federal Election Commission data, OpenSecrets, state databases. Contributions reported; no assertion of quid pro quo.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2">Calculation Methods</h4>
              <p>Wealth projections based on reported net worth changes over documented period. Death projections use CDC daily rate. Ratios are mathematical comparisons for context only.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 px-4 bg-gradient-to-br from-rx-orange to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">This Analysis Is Shareable</h2>
          <p className="text-xl md:text-2xl mb-8">Every visualization draws from cited sources. Share so more people can review the documented relationships and timelines.</p>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8">
            <div className="text-2xl font-bold mb-4">294 more people will die today. And tomorrow. And every day.</div>
            <div className="text-lg">CDC data documents it. The human cost continues.</div>
          </div>
        </div>
      </div>

      <footer className="border-t-4 border-rx-orange pt-8 pb-8 text-center text-clinical-grey bg-white">
        <p>© 2025 The Forgotten Code Research Institute. Data accurate as of February 11, 2025.</p>
        <p className="mt-2 text-rx-orange font-bold">1.2 million deaths documented. $20 billion in wealth increase reported. Review the primary sources.</p>
      </footer>
    </div>
  );
}
