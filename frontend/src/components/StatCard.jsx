import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { rateRadarStat } from '../utils/metricRatings';

const statDefinitions = {
  Liquidity: 'Ability to meet short-term obligations (Current Ratio). Higher is better.',
  Growth: 'Rate at which revenue is increasing. Higher is better.',
  Profitability: 'Efficiency of generating profit from revenue. Higher is better.',
  Volatility: 'Beta-based price swing score. Lower score indicates lower volatility.',
  Solvency: 'Ability to meet long-term debts and obligations. Higher is better.',
  Innovation: 'Gross margin proxy; efficiency of production. Higher is better.',
};

const STAT_ORDER = ['Liquidity', 'Growth', 'Profitability', 'Volatility', 'Solvency', 'Innovation'];

const CustomTick = ({ payload, x, y, cx, cy, setTooltip, stats, isCompare }) => {
  const score = stats ? stats[payload.value] : null;
  const rating = rateRadarStat(payload.value, score);
  const labelColor = isCompare ? '#94a3b8' : rating.hex;

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        textAnchor={(x - cx) > 5 ? 'start' : (x - cx) < -5 ? 'end' : 'middle'}
        dominantBaseline={(y - cy) > 5 ? 'hanging' : (y - cy) < -5 ? 'auto' : 'central'}
        fill={labelColor}
        fontSize={10}
        fontWeight={600}
        style={{ cursor: 'help' }}
        onMouseEnter={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const summary = !isCompare && score !== null && score !== undefined
            ? `Score: ${score}/100 (${rating.label})`
            : null;
          setTooltip({
            text: statDefinitions[payload.value],
            summary,
            color: labelColor,
            x: rect.left + rect.width / 2,
            y: rect.top,
          });
        }}
        onMouseLeave={() => setTooltip(null)}
      >
        {payload.value}
      </text>
    </g>
  );
};

const StatCard = ({ data, compareData, accentColor = '#38bdf8', compareColor = '#ffffff' }) => {
  const [tooltip, setTooltip] = React.useState(null);

  if (!data) return null;

  const { stats, category, name, ticker, logo_url } = data;

  const cleanStats = (val) => {
    const num = Number(val);
    return Number.isNaN(num) ? 0 : num;
  };

  const chartData = STAT_ORDER.map((subject) => ({
    subject,
    A: cleanStats(stats?.[subject]),
    B: compareData ? cleanStats(compareData.stats?.[subject]) : 0,
    fullMark: 100,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-fin-card backdrop-blur-md border border-fin-border rounded-xl p-5 w-full h-full flex flex-col items-center"
    >
      {/* Tooltip Portal */}
      {tooltip && (
        <div
          className="fixed z-50 bg-slate-900/95 text-slate-200 text-xs p-2.5 rounded-lg border border-slate-700 shadow-xl pointer-events-none backdrop-blur-sm max-w-[220px] -translate-x-1/2 -translate-y-full"
          style={{ top: tooltip.y - 8, left: tooltip.x }}
        >
          <p>{tooltip.text}</p>
          {tooltip.summary && (
            <p className="mt-1 font-semibold" style={{ color: tooltip.color }}>
              {tooltip.summary}
            </p>
          )}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-slate-700"></div>
        </div>
      )}

      {/* Header - Only show if NOT in compare mode, or show simplified */}
      {!compareData ? (
        <div className="flex items-center gap-4 mb-3 w-full">
          <div
            className="w-14 h-14 rounded-xl bg-slate-900 border border-fin-border flex items-center justify-center overflow-hidden shadow-lg p-2 shrink-0"
            style={{ boxShadow: `0 0 20px -5px ${accentColor}40`, borderColor: `${accentColor}40` }}
          >
            {logo_url ? (
              <img src={logo_url} alt={ticker} className="w-full h-full object-contain" />
            ) : (
              <span className="text-2xl font-bold" style={{ color: accentColor }}>{ticker[0]}</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-fin-text-primary truncate">{name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide truncate"
                style={{ backgroundColor: `${accentColor}20`, color: accentColor, borderColor: `${accentColor}30`, borderWidth: '1px' }}
              >
                {category}
              </span>
              <span className="text-fin-text-secondary text-sm font-mono">{ticker}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center gap-6 mb-3 w-full">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: accentColor }}></div>
            <span className="font-bold">{ticker}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: compareColor }}></div>
            <span className="font-bold">{compareData.ticker}</span>
          </div>
        </div>
      )}

      {/* Radar Chart */}
      <div className="w-full flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis
              dataKey="subject"
              tick={<CustomTick setTooltip={setTooltip} stats={stats} isCompare={Boolean(compareData)} />}
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name={ticker}
              dataKey="A"
              stroke={accentColor}
              strokeWidth={3}
              fill={accentColor}
              fillOpacity={0.25}
            />
            {compareData && (
              <Radar
                name={compareData.ticker}
                dataKey="B"
                stroke={compareColor}
                strokeWidth={3}
                fill={compareColor}
                fillOpacity={0.25}
              />
            )}
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Color-Coded Breakdown Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full mt-3">
        {STAT_ORDER.map((statName) => {
          const scoreA = stats?.[statName];
          const ratingA = rateRadarStat(statName, scoreA);

          if (compareData) {
            const scoreB = compareData.stats?.[statName];
            const ratingB = rateRadarStat(statName, scoreB);
            return (
              <div
                key={statName}
                className="flex flex-col p-2 rounded-lg border bg-slate-900/40 border-slate-700/60"
              >
                <span className="text-[10px] text-fin-text-secondary font-semibold uppercase tracking-wide mb-1 truncate">
                  {statName}
                </span>
                <div className="flex items-center justify-between gap-1 text-xs font-mono font-bold">
                  <span className={`px-1.5 py-0.5 rounded ${ratingA.badgeBg} ${ratingA.text}`} title={`${ticker}: ${ratingA.label}`}>
                    {scoreA ?? 'N/A'}
                  </span>
                  <span className="text-[10px] text-slate-600 font-sans">vs</span>
                  <span className={`px-1.5 py-0.5 rounded ${ratingB.badgeBg} ${ratingB.text}`} title={`${compareData.ticker}: ${ratingB.label}`}>
                    {scoreB ?? 'N/A'}
                  </span>
                </div>
              </div>
            );
          }

          return (
            <div
              key={statName}
              className={`flex flex-col p-2 rounded-lg border ${ratingA.bg} ${ratingA.border}`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] text-fin-text-secondary font-semibold uppercase tracking-wide truncate">
                  {statName}
                </span>
                {ratingA.key !== 'neutral' && (
                  <span className={`text-[9px] font-semibold px-1 py-0.5 rounded leading-none ${ratingA.badgeBg} ${ratingA.text}`}>
                    {ratingA.label}
                  </span>
                )}
              </div>
              <span className={`text-sm font-bold font-mono mt-0.5 ${ratingA.text}`}>
                {scoreA !== null && scoreA !== undefined ? `${scoreA}/100` : 'N/A'}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default StatCard;
