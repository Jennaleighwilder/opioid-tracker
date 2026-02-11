import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as d3 from 'd3';
import { sankey, sankeyLinkHorizontal } from 'd3-sankey';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency } from '../../utils/calculations';

function buildSankeyData() {
  const nodes = [
    { id: 'settlement', name: 'Settlement Funds' },
    { id: 'mat', name: 'MAT Medications' },
    { id: 'indivior', name: 'Indivior' },
    { id: 'oaktree', name: 'Oaktree' },
    { id: 'brookfield', name: 'Brookfield' },
    { id: 'offshore', name: 'Offshore' },
    { id: 'politics', name: 'Political Donations' }
  ];
  const links = [
    { source: 0, target: 1, value: 40500000000 },
    { source: 1, target: 2, value: 16200000000 },
    { source: 2, target: 3, value: 365000000 },
    { source: 3, target: 4, value: 151000000 },
    { source: 3, target: 5, value: 641000000 },
    { source: 3, target: 6, value: 222000000 }
  ];
  return { nodes, links };
}

export default function SankeyBloodMoney() {
  const svgRef = useRef(null);
  const width = 900;
  const height = 500;

  useEffect(() => {
    if (!svgRef.current) return;

    const { nodes, links } = buildSankeyData();
    const graphData = { nodes: nodes.map((d, i) => ({ ...d })), links: links.map(l => ({ ...l })) };

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.append('rect').attr('width', width).attr('height', height).attr('fill', '#0d0d0d');

    try {
      const sankeyGenerator = sankey()
        .nodeWidth(20)
        .nodePadding(20)
        .extent([[0, 0], [width, height]]);

      const graph = sankeyGenerator(graphData);

      const g = svg.append('g');

      if (graph.links && graph.links.length > 0) {
        g.selectAll('.link')
          .data(graph.links)
          .join('path')
          .attr('class', 'link')
          .attr('d', sankeyLinkHorizontal())
          .attr('fill', 'none')
          .attr('stroke', '#FFD700')
          .attr('stroke-opacity', 0.5)
          .attr('stroke-width', d => Math.max(2, d.width || 5));
      }

      if (graph.nodes && graph.nodes.length > 0) {
        g.selectAll('.node')
          .data(graph.nodes)
          .join('rect')
          .attr('class', 'node')
          .attr('x', d => d.x0 ?? 0)
          .attr('y', d => d.y0 ?? 0)
          .attr('width', d => Math.max(1, (d.x1 ?? d.x0) - d.x0))
          .attr('height', d => Math.max(1, (d.y1 ?? d.y0) - d.y0))
          .attr('fill', '#FFD700')
          .attr('fill-opacity', 0.7);

        g.selectAll('.label')
          .data(graph.nodes)
          .join('text')
          .attr('class', 'label')
          .attr('x', d => (d.x0 ?? 0) < width / 2 ? (d.x1 ?? d.x0) + 6 : (d.x0 ?? 0) - 6)
          .attr('y', d => ((d.y0 ?? 0) + (d.y1 ?? d.y0)) / 2)
          .attr('dy', '0.35em')
          .attr('text-anchor', d => (d.x0 ?? 0) < width / 2 ? 'start' : 'end')
          .attr('fill', '#FFFFFF')
          .text(d => d.name ?? '');
      }
    } catch (err) {
      // Fallback: simple flow diagram if sankey fails
      const g = svg.append('g');
      const labels = ['Settlement', 'MAT', 'Indivior', 'Oaktree', 'Offshore'];
      labels.forEach((name, i) => {
        g.append('rect').attr('x', 50 + i * 170).attr('y', 200).attr('width', 140).attr('height', 40).attr('fill', '#FFD700').attr('opacity', 0.7);
        g.append('text').attr('x', 120 + i * 170).attr('y', 225).attr('text-anchor', 'middle').attr('fill', '#FFFFFF').text(name);
        if (i < labels.length - 1) {
          g.append('line').attr('x1', 190 + i * 170).attr('y1', 220).attr('x2', 60 + (i + 1) * 170).attr('y2', 220).attr('stroke', '#FFD700').attr('stroke-width', 4);
        }
      });
    }
  }, []);

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-gold-bars mb-2 text-shadow-glow chart-enter">Settlement Fund Flow</h2>
        <p className="text-corruption-grey text-lg">Per court settlements and state disbursement records: $54B → ~90% to MAT → Indivior/Alkermes → entities with disclosed ownership → offshore/political</p>
      </motion.div>

      <div className="bg-void-black border-2 border-gold-bars rounded-lg p-6 overflow-x-auto chart-container min-h-[400px]">
        <svg ref={svgRef} width={width} height={height} className="block" style={{ minWidth: width, minHeight: height }} />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="stat-card border-gold-bars">
          <p className="text-xs text-corruption-grey uppercase">Settlement → MAT</p>
          <p className="text-2xl font-bold text-gold-bars">{formatCurrency(40500000000)}</p>
        </div>
        <div className="stat-card border-blood-red">
          <p className="text-xs text-corruption-grey uppercase">Offshore Extraction</p>
          <p className="text-2xl font-bold text-blood-red">{formatCurrency(641000000)}</p>
        </div>
        <div className="stat-card border-politician-purple">
          <p className="text-xs text-corruption-grey uppercase">Political Donations</p>
          <p className="text-2xl font-bold text-politician-purple">{formatCurrency(222000000)}</p>
        </div>
      </div>
    </div>
  );
}
