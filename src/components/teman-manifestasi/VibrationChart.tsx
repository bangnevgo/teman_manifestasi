'use client';

import React, { useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function VibrationChart() {
  const vibration = useAppStore((s) => s.vibration);

  const data = useMemo(() => {
    // Take last 7 entries
    const recent = vibration.slice(-7);
    return recent.map((v) => ({
      label: v.date,
      value: v.energyValue,
    }));
  }, [vibration]);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-40" style={{ color: 'var(--text-muted)' }}>
        Belum ada data vibrasi
      </div>
    );
  }

  const width = 300;
  const height = 140;
  const padding = { top: 20, right: 20, bottom: 30, left: 35 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;
  const maxVal = 10;

  const points = data.map((d, i) => ({
    x: padding.left + (i / (data.length - 1 || 1)) * chartW,
    y: padding.top + chartH - (d.value / maxVal) * chartH,
    label: d.label,
    value: d.value,
  }));

  // Create smooth curve path
  const curvePath = points.reduce((path, point, i) => {
    if (i === 0) return `M ${point.x},${point.y}`;
    const prev = points[i - 1];
    const cpx1 = prev.x + (point.x - prev.x) * 0.4;
    const cpx2 = prev.x + (point.x - prev.x) * 0.6;
    return `${path} C ${cpx1},${prev.y} ${cpx2},${point.y} ${point.x},${point.y}`;
  }, '');

  // Area fill path
  const areaPath = `${curvePath} L ${points[points.length - 1].x},${padding.top + chartH} L ${points[0].x},${padding.top + chartH} Z`;

  const avg = data.reduce((sum, d) => sum + d.value, 0) / data.length;
  const insight =
    avg >= 8
      ? 'Vibrasimu sangat tinggi! Semesta merespons energi positifmu ✨'
      : avg >= 6
        ? 'Vibrasimu cukup baik, terus jaga dan naikkan energi positifmu! 💫'
        : 'Vibrasimu bisa ditingkatkan. Coba lakukan ritual harianmu dan catat syukurmu 🌟';

  return (
    <div>
      <svg
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        style={{ maxWidth: '400px' }}
      >
        {/* Grid lines */}
        {[2, 4, 6, 8, 10].map((v) => (
          <line
            key={v}
            x1={padding.left}
            y1={padding.top + chartH - (v / maxVal) * chartH}
            x2={width - padding.right}
            y2={padding.top + chartH - (v / maxVal) * chartH}
            stroke="var(--border-color)"
            strokeWidth="0.5"
            strokeDasharray="4,4"
          />
        ))}

        {/* Y-axis labels */}
        {[2, 4, 6, 8, 10].map((v) => (
          <text
            key={v}
            x={padding.left - 8}
            y={padding.top + chartH - (v / maxVal) * chartH + 4}
            textAnchor="end"
            fill="var(--text-muted)"
            fontSize="10"
          >
            {v}
          </text>
        ))}

        {/* Area fill */}
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--gold)" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#areaGrad)" />

        {/* Line */}
        <path
          d={curvePath}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Data points */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="5" fill="var(--accent)" stroke="var(--gold)" strokeWidth="2" />
            {/* X-axis label */}
            <text
              x={p.x}
              y={height - 8}
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9"
            >
              {p.label.substring(0, 3)}
            </text>
          </g>
        ))}
      </svg>
      <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
        {insight}
      </p>
    </div>
  );
}
