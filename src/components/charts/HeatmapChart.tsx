// ═══════════════════════════════════════════════════════════════
// HeatmapChart — Heatmap using d3
// important we import only the specific d3 modules we need, not the entire d3 library
// but if we import from 'd3' we will get the entire library (~250KB) even if we only use 2 functions
// treeshaking should eliminate the unused parts, but it's always better to be explicit in imports for better tree-shaking results
// we will test that in the bundle analysis phase
// ═══════════════════════════════════════════════════════════════

import { heatmapData } from '@api/mockData';
import { scaleBand, scaleSequential } from 'd3-scale';
import { interpolateBlues } from 'd3-scale-chromatic';
import { select } from 'd3-selection';
import { useEffect, useRef } from 'react';

// ⚠️  note we are NOT importing from 'd3' directly, which would be a disaster for our bundle size
// if we wrote : import * as d3 from 'd3'
// we would be importing the entire d3 library, which would be a disaster for our bundle size

const DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export function HeatmapChart() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const margin = { top: 20, right: 20, bottom: 30, left: 80 };
    const width = 600 - margin.left - margin.right;
    const height = 200 - margin.top - margin.bottom;

    const svg = select(svgRef.current);
    svg.selectAll('*').remove(); // clean slate for re-rendering

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // ═══════════════════════════════════════════════════════════
    //  scales
    // ═══════════════════════════════════════════════════════════
    const xScale = scaleBand<number>()
      .range([0, width])
      .domain(Array.from({ length: 24 }, (_, i) => i))
      .padding(0.05);

    const yScale = scaleBand<number>()
      .range([0, height])
      .domain([0, 1, 2, 3, 4, 5, 6])
      .padding(0.05);

    const colorScale = scaleSequential(interpolateBlues).domain([0, 100]);

    // ═══════════════════════════════════════════════════════════
    // cells
    // important to use the scales for positioning and sizing to ensure everything is consistent and responsive
    // ═══════════════════════════════════════════════════════════
    g.selectAll('rect')
      .data(heatmapData)
      .enter()
      .append('rect')
      .attr('x', (d) => xScale(d.hour) ?? 0)
      .attr('y', (d) => yScale(d.day) ?? 0)
      .attr('width', xScale.bandwidth())
      .attr('height', yScale.bandwidth())
      .attr('fill', (d) => colorScale(d.value))
      .attr('rx', 2);

    // ═══════════════════════════════════════════════════════════
    // days labels
    // ═══════════════════════════════════════════════════════════
    g.selectAll('.day-label')
      .data(DAYS)
      .enter()
      .append('text')
      .attr('class', 'day-label')
      .attr('x', -10)
      .attr('y', (_, i) => (yScale(i) ?? 0) + yScale.bandwidth() / 2)
      .attr('text-anchor', 'end')
      .attr('alignment-baseline', 'middle')
      .attr('fill', '#666')
      .style('font-size', '12px')
      .text((d) => d);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">weekly activity heatmap</h3>
      <svg ref={svgRef} width="600" height="200" />
    </div>
  );
}
