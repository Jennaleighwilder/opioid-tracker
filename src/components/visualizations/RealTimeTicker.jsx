import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency, formatNumber } from '../../utils/calculations';

export default function RealTimeTicker() {
  const [currentDeaths, setCurrentDeaths] = useState(trackerData.deaths.total_cumulative);
  const [todayDeaths, setTodayDeaths] = useState(0);
  const [billionaireGainToday, setBillionaireGainToday] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  const DEATHS_PER_DAY = trackerData.deaths.daily_rate || 294.6;
  const DEATHS_PER_MINUTE = DEATHS_PER_DAY / (24 * 60);
  const BILLIONAIRE_GAIN_PER_DAY = 52054;
  const BILLIONAIRE_GAIN_PER_SECOND = BILLIONAIRE_GAIN_PER_DAY / (24 * 60 * 60);
  const SETTLEMENT_TO_MAT_PER_DAY = 22200000;
  const OAKTREE_EXTRACTION_PER_DAY = 200000;
  const TAX_AVOIDED_PER_DAY = 45753;
  const POLITICAL_ROI = 8468;

  useEffect(() => {
    const deathInterval = setInterval(() => {
      setCurrentDeaths(prev => prev + DEATHS_PER_MINUTE);
    }, 60000);

    const wealthInterval = setInterval(() => {
      setBillionaireGainToday(prev => prev + BILLIONAIRE_GAIN_PER_SECOND);
      setCurrentTime(new Date());
    }, 1000);

    const updateTodayDeaths = () => {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const millisSinceMidnight = now - midnight;
      const minutesSinceMidnight = millisSinceMidnight / (1000 * 60);
      setTodayDeaths(minutesSinceMidnight * DEATHS_PER_MINUTE);
      setBillionaireGainToday(minutesSinceMidnight * (BILLIONAIRE_GAIN_PER_SECOND * 60));
    };

    updateTodayDeaths();
    const midnightUpdate = setInterval(updateTodayDeaths, 60000);

    return () => {
      clearInterval(deathInterval);
      clearInterval(wealthInterval);
      clearInterval(midnightUpdate);
    };
  }, []);

  const tickerItems = [
    { label: 'DEATHS TODAY', value: Math.floor(todayDeaths), color: 'text-blood-red', icon: '☠️', pulse: true },
    { label: 'BILLIONAIRE GAIN TODAY', value: formatCurrency(billionaireGainToday), color: 'text-gold-bars', icon: '💰', shimmer: true },
    { label: 'SETTLEMENT → MAT', value: `${formatCurrency(SETTLEMENT_TO_MAT_PER_DAY)}/day`, color: 'text-pharma-blue', icon: '💊' },
    { label: 'OAKTREE EXTRACTION', value: `${formatCurrency(OAKTREE_EXTRACTION_PER_DAY)}/day ↑`, color: 'text-pharmacy-green', icon: '📈' },
    { label: 'TAX AVOIDED (OFFSHORE)', value: `${formatCurrency(TAX_AVOIDED_PER_DAY)}/day`, color: 'text-offshore-teal', icon: '🏝️' },
    { label: 'POLITICAL ROI', value: `${formatNumber(POLITICAL_ROI)}%`, color: 'text-politician-purple', icon: '📊' },
    { label: 'TOTAL CUMULATIVE DEATHS', value: formatNumber(Math.floor(currentDeaths)), color: 'text-arterial-red', icon: '⚰️', pulse: true }
  ];

  const scrollingFacts = [
    `Paul Singer paid $0 in taxes on $100M Cayman profits`,
    `Bruce Karsh's mansion = 6,882 victims' settlements`,
    `Teva PAID $4.25B settlement, RECEIVED $6B back`,
    `Justice Alito flew on Singer's jet, voted in his case WITHOUT RECUSAL`,
    `90% of settlement money went to MORE DRUGS, not treatment`,
    `For every $1 victims received, billionaires extracted $4`,
    `Elliott Management ROI: 8,468% on political donations`,
    `Brookfield avoided $5.3B in taxes while Carney was PM advisor`,
    `Karsh Foundation: $336M tax-free while victims got $10K each`,
    `Treatment beds built: MINIMAL. Billionaire mansions bought: $300M+`
  ];

  const [currentFactIndex, setCurrentFactIndex] = useState(0);

  useEffect(() => {
    const factInterval = setInterval(() => {
      setCurrentFactIndex(prev => (prev + 1) % scrollingFacts.length);
    }, 8000);
    return () => clearInterval(factInterval);
  }, []);

  return (
    <div className="w-full bg-rx-orange border-y-4 border-amber-bottle shadow-2xl">
      <div className="overflow-hidden py-4 bg-rx-cream">
        <motion.div
          className="flex space-x-8 px-4"
          animate={{ x: [0, -50] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        >
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center space-x-3 min-w-max px-6 py-2 bg-white border-2 border-rx-orange rounded-lg shadow-rx-label">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="text-xs text-label-black uppercase tracking-wider">{item.label}</p>
                <p className={`text-xl font-bold ${item.color} ${item.pulse ? 'death-counter' : ''} ${item.shimmer ? 'wealth-counter' : ''}`}>
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="bg-warning-orange py-2 px-4 overflow-hidden border-y-2 border-label-black">
        <motion.div
          key={currentFactIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-sm font-bold text-white">🚨 {scrollingFacts[currentFactIndex]}</p>
        </motion.div>
      </div>
      <div className="bg-rx-cream py-3 px-4 border-t-2 border-rx-orange">
        <div className="flex justify-around items-center text-xs text-label-black">
          <div className="text-center">
            <p className="text-clinical-grey uppercase">Deaths/Minute</p>
            <p className="text-death-red font-bold">{DEATHS_PER_MINUTE.toFixed(2)}</p>
          </div>
          <div className="h-8 w-px bg-rx-orange" />
          <div className="text-center">
            <p className="text-clinical-grey uppercase">Wealth Gain/Second</p>
            <p className="text-wealth-gold font-bold">${BILLIONAIRE_GAIN_PER_SECOND.toFixed(2)}</p>
          </div>
          <div className="h-8 w-px bg-rx-orange" />
          <div className="text-center">
            <p className="text-clinical-grey uppercase">Last Update</p>
            <p className="text-pharmacy-green font-bold">{currentTime.toLocaleTimeString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
