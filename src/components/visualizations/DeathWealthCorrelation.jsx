import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  ComposedChart
} from 'recharts';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency, formatNumber } from '../../utils/calculations';

export default function DeathWealthCorrelation() {
  const [playAnimation, setPlayAnimation] = useState(false);

  const chartData = useMemo(() => {
    const deathsByYear = trackerData.deaths.by_year;
    const timeline = trackerData.timeline;

    return deathsByYear.map(yearData => {
      const timelineEvent = timeline.find(t => new Date(t.date).getFullYear() === yearData.year);
      const totalWealth = timelineEvent?.singer_wealth
        ? (timelineEvent.singer_wealth + (timelineEvent.karsh_wealth || 0) + (timelineEvent.marks_wealth || 0))
        : null;

      return {
        year: yearData.year,
        deaths: yearData.cumulative,
        annualDeaths: yearData.deaths,
        billionaireWealth: totalWealth,
        events: timeline.filter(t => new Date(t.date).getFullYear() === yearData.year)
      };
    });
  }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-void-black border-2 border-blood-red p-4 rounded-lg shadow-xl">
          <p className="text-toxic-yellow font-bold text-lg mb-2">{label}</p>
          <p className="text-blood-red font-semibold">💀 Cumulative Deaths: {formatNumber(data.deaths)}</p>
          <p className="text-blood-red text-sm">Annual: {formatNumber(data.annualDeaths)}</p>
          {data.billionaireWealth && (
            <p className="text-gold-bars font-semibold mt-2">💰 Combined Billionaire Wealth: {formatCurrency(data.billionaireWealth)}</p>
          )}
          {data.events?.length > 0 && (
            <div className="mt-2 pt-2 border-t border-corruption-grey">
              {data.events.map((event, idx) => (
                <p key={idx} className="text-emergency-orange text-xs mt-1">⚠️ {event.event}</p>
              ))}
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const CustomDot = (props) => {
    const { cx, cy, payload } = props;
    if (payload.events?.length > 0) {
      return (
        <g>
          <circle cx={cx} cy={cy} r={8} fill="#FF4500" stroke="#FFD700" strokeWidth={2} className="animate-pulse-red" />
        </g>
      );
    }
    return null;
  };

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6">
        <h2 className="text-4xl font-bold text-blood-red mb-2 text-shadow-glow">The Death-Wealth Correlation</h2>
        <p className="text-corruption-grey text-lg">Public records show correlation: deaths and disclosed wealth increased during the same period. Data suggests further review.</p>
      </motion.div>

      <div className="relative chart-container bg-void-black border-2 border-blood-red rounded-lg p-6">
        <ResponsiveContainer width="100%" height={500} minHeight={400}>
          <ComposedChart data={chartData} margin={{ top: 20, right: 80, left: 80, bottom: 60 }}>
            <defs>
              <linearGradient id="deathGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF0000" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF0000" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="wealthGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FFD700" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#696969" opacity={0.2} />
            <XAxis dataKey="year" stroke="#FFFFFF" tick={{ fill: '#FFFFFF' }} label={{ value: 'Year', position: 'insideBottom', offset: -10, fill: '#FFFFFF' }} />
            <YAxis yAxisId="left" stroke="#FF0000" tick={{ fill: '#FF0000' }} tickFormatter={formatNumber} label={{ value: 'Cumulative Deaths', angle: -90, position: 'insideLeft', fill: '#FF0000', offset: 10 }} />
            <YAxis yAxisId="right" orientation="right" stroke="#FFD700" tick={{ fill: '#FFD700' }} tickFormatter={formatCurrency} label={{ value: 'Billionaire Wealth', angle: 90, position: 'insideRight', fill: '#FFD700', offset: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="line" />
            <ReferenceLine x={1996} yAxisId="left" stroke="#FF4500" strokeDasharray="3 3" label={{ value: 'OxyContin Launch', position: 'top', fill: '#FF4500' }} />
            <ReferenceLine x={2007} yAxisId="left" stroke="#FFA500" strokeDasharray="3 3" label={{ value: 'First Conviction', position: 'top', fill: '#FFA500' }} />
            <ReferenceLine x={2019} yAxisId="left" stroke="#FF0000" strokeDasharray="3 3" label={{ value: 'Indivior Indicted', position: 'top', fill: '#FF0000' }} />
            <ReferenceLine x={2021} yAxisId="left" stroke="#FFFFFF" strokeDasharray="3 3" label={{ value: '$26B Settlement', position: 'top', fill: '#FFFFFF' }} />
            <Area yAxisId="left" type="monotone" dataKey="deaths" fill="url(#deathGradient)" stroke="none" />
            <Line yAxisId="left" type="monotone" dataKey="deaths" stroke="#FF0000" strokeWidth={4} dot={<CustomDot />} name="Cumulative Deaths" animationDuration={playAnimation ? 3000 : 0} />
            <Area yAxisId="right" type="monotone" dataKey="billionaireWealth" fill="url(#wealthGradient)" stroke="none" />
            <Line yAxisId="right" type="monotone" dataKey="billionaireWealth" stroke="#FFD700" strokeWidth={4} dot={false} name="Billionaire Wealth" className="animate-shimmer-gold" animationDuration={playAnimation ? 3000 : 0} />
          </ComposedChart>
        </ResponsiveContainer>

        <div className="absolute top-4 right-4 space-y-2">
          <motion.div className="stat-card border-blood-red" whileHover={{ scale: 1.05 }}>
            <p className="text-xs text-corruption-grey uppercase">Total Deaths</p>
            <p className="text-2xl font-bold text-blood-red death-counter">{formatNumber(trackerData.deaths.total_cumulative)}</p>
          </motion.div>
          <motion.div className="stat-card border-gold-bars" whileHover={{ scale: 1.05 }}>
            <p className="text-xs text-corruption-grey uppercase">Billionaire Gain</p>
            <p className="text-2xl font-bold text-gold-bars wealth-counter">{formatCurrency(trackerData.extraction_summary.billionaire_total_gain)}</p>
          </motion.div>
          <motion.div className="stat-card border-emergency-orange" whileHover={{ scale: 1.05 }}>
            <p className="text-xs text-corruption-grey uppercase">Extraction Ratio</p>
            <p className="text-2xl font-bold text-emergency-orange">{trackerData.extraction_summary.extraction_ratio}:1</p>
            <p className="text-xs text-flesh-pink mt-1">Billionaires vs Victims</p>
          </motion.div>
        </div>
      </div>

      <div className="mt-8 p-6 bg-void-black border-2 border-blood-red rounded-lg">
        <p className="text-settlement-white text-lg font-semibold mb-2">📊 What This Documents:</p>
        <p className="text-corruption-grey">
          CDC mortality data and Forbes/disclosure net worth figures show a correlation observed during the same period: as opioid-involved deaths increased, financial disclosures report growth in hedge fund principals' wealth. Settlement terms allocated funds to MAT spending; companies producing MAT drugs have disclosed hedge fund ownership. <span className="text-blood-red font-bold">Correlation observed; causation not asserted.</span>
        </p>
      </div>
    </div>
  );
}
