import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as d3 from 'd3';
import trackerData from '../../data/tracker-data.json';
import { formatCurrency } from '../../utils/calculations';

export default function NetworkGraph() {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 600;

    const nodes = [
      ...trackerData.billionaires.map((b, i) => ({ id: b.id, name: b.name, group: 'billionaire', ...b })),
      { id: 'indivior', name: 'Indivior', group: 'company' },
      { id: 'oaktree', name: 'Oaktree', group: 'company' },
      { id: 'elliott', name: 'Elliott', group: 'company' },
      { id: 'brookfield', name: 'Brookfield', group: 'company' },
      { id: 'alkermes', name: 'Alkermes', group: 'company' },
      { id: 'cayman', name: 'Cayman SPVs', group: 'offshore' }
    ];

    const links = [
      { source: 'singer', target: 'elliott' },
      { source: 'karsh', target: 'oaktree' },
      { source: 'marks', target: 'oaktree' },
      { source: 'carney', target: 'brookfield' },
      { source: 'oaktree', target: 'indivior' },
      { source: 'elliott', target: 'alkermes' },
      { source: 'brookfield', target: 'oaktree' },
      { source: 'karsh', target: 'indivior' },
      { source: 'singer', target: 'cayman' },
      { source: 'karsh', target: 'cayman' }
    ];

    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id(d => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.append('rect').attr('width', width).attr('height', height).attr('fill', '#0d0d0d');

    const link = svg.append('g').selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', '#696969')
      .attr('stroke-opacity', 0.6);

    const node = svg.append('g').selectAll('circle')
      .data(nodes)
      .join('circle')
      .attr('r', d => d.group === 'billionaire' ? 12 : 8)
      .attr('fill', d => d.color || (d.group === 'offshore' ? '#008B8B' : '#FFD700'))
      .call(d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended));

    const label = svg.append('g').selectAll('text')
      .data(nodes)
      .join('text')
      .text(d => d.name)
      .attr('font-size', 10)
      .attr('fill', '#FFFFFF')
      .attr('dx', 15)
      .attr('dy', 4);

    function dragstarted(event) { simulation.alphaTarget(0.3).restart(); }
    function dragged(event, d) { d.fx = event.x; d.fy = event.y; }
    function dragended(event) { event.subject.fx = null; event.subject.fy = null; simulation.alphaTarget(0); }

    simulation.on('tick', () => {
      link
        .attr('x1', d => d.source?.x ?? 0)
        .attr('y1', d => d.source?.y ?? 0)
        .attr('x2', d => d.target?.x ?? 0)
        .attr('y2', d => d.target?.y ?? 0);
      node.attr('cx', d => d.x ?? width / 2).attr('cy', d => d.y ?? height / 2);
      label.attr('x', d => d.x ?? width / 2).attr('y', d => d.y ?? height / 2);
    });
  }, []);

  return (
    <div className="viz-container">
      <Link to="/" className="text-blood-red hover:text-gold-bars mb-4 inline-block">← Back to Dashboard</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-4xl font-bold text-blood-red mb-2 text-shadow-glow">Ownership & Connection Network</h2>
        <p className="text-corruption-grey text-lg">SEC filings show board positions, ownership links, and entity structures. Drag nodes to explore. No assertion of illegal coordination.</p>
      </motion.div>

      <div className="bg-void-black border-2 border-corruption-grey rounded-lg p-6 overflow-x-auto chart-container min-h-[400px]">
        <svg ref={svgRef} width={800} height={600} className="block" />
      </div>

      <div className="mt-8 flex gap-4">
        <div className="flex items-center"><span className="w-4 h-4 rounded-full bg-gold-bars mr-2" />Billionaire</div>
        <div className="flex items-center"><span className="w-4 h-4 rounded-full bg-pharma-blue mr-2" />Company</div>
        <div className="flex items-center"><span className="w-4 h-4 rounded-full bg-offshore-teal mr-2" />Offshore</div>
      </div>
    </div>
  );
}
