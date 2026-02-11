import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency, formatNumber } from '../../utils/calculations';

export default function Timeline() {
  const events = trackerData.timeline;

  const getTypeColor = (type) => {
    const colors = {
      crisis_start: 'border-blood-red',
      legal_action: 'border-emergency-orange',
      corporate_maneuver: 'border-pharma-blue',
      crisis: 'border-blood-red',
      vulture_swoop: 'border-gold-bars',
      settlement: 'border-toxic-green',
      extraction: 'border-gold-bars',
      political_corruption: 'border-politician-purple'
    };
    return colors[type] || 'border-corruption-grey';
  };

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-emergency-orange mb-2 text-shadow-glow">Documented Timeline</h2>
        <p className="text-corruption-grey text-lg">Key events from OxyContin launch to present, per court records, SEC filings, and news reports.</p>
      </motion.div>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-corruption-grey" />
        <div className="space-y-8">
          {events.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative pl-16 pb-8 border-l-4 ${getTypeColor(event.type)} ml-6`}
            >
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-void-black border-2 border-blood-red" />
              <p className="text-corruption-grey text-sm">{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
              <h3 className="text-xl font-bold text-settlement-white mt-2">{event.event}</h3>
              <div className="mt-2 space-y-1 text-corruption-grey text-sm">
                {event.deaths_cumulative != null && <p> Cumulative deaths: {formatNumber(event.deaths_cumulative)}</p>}
                {event.singer_wealth != null && <p>Singer wealth: {formatCurrency(event.singer_wealth)}</p>}
                {event.settlement_amount != null && <p>Settlement: {formatCurrency(event.settlement_amount)}</p>}
                {event.stock_crash_percent != null && <p>Stock crash: {event.stock_crash_percent}%</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
