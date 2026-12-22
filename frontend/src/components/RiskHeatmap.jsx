import React from 'react';
import { motion } from 'framer-motion';
import { RATING_STYLES, rateCorrelation } from '../utils/metricRatings';

const RiskHeatmap = ({ data }) => {
  if (!data || !data.matrix || !data.tickers) return null;

  const { tickers, matrix } = data;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-fin-card border border-fin-border rounded-xl p-4 w-full h-full flex flex-col"
    >
        <h3 className="text-sm text-fin-text-primary font-bold mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-fin-text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>
            Correlation Heatmap
        </h3>
        
        <div className="flex-1 overflow-auto flex flex-col items-center justify-center">
             <div className="relative grid gap-1" style={{ gridTemplateColumns: `auto repeat(${tickers.length}, minmax(40px, 1fr))` }}>
                 {/* Header Row */}
                 <div className="h-8"></div>
                 {tickers.map(t => (
                     <div key={`head-${t}`} className="h-8 flex items-center justify-center p-1 text-xs font-bold text-fin-text-secondary truncate text-center">
                         {t}
                     </div>
                 ))}

                 {/* Body Rows */}
                 {tickers.map((rowTicker, rIdx) => (
                     <React.Fragment key={`row-${rowTicker}`}>
                         {/* Row Label */}
                         <div className="flex items-center justify-end pr-2 py-1 text-xs font-bold text-fin-text-secondary">
                             {rowTicker}
                         </div>
                         
                         {/* Cells */}
                         {matrix[rIdx].map((cellValue, cIdx) => {
                             const isDiagonal = rIdx === cIdx;
                             const rating = rateCorrelation(cellValue, isDiagonal);
                             return (
                                 <div 
                                    key={`cell-${rowTicker}-${tickers[cIdx]}`}
                                    className={`aspect-square flex items-center justify-center text-[10px] font-mono font-semibold rounded-sm border transition-all hover:ring-1 hover:ring-white z-10 hover:z-20 relative group cursor-default ${rating.bg} ${rating.border} ${rating.text}`}
                                 >
                                     <span>{cellValue.toFixed(2)}</span>
                                     
                                     {/* Tooltip */}
                                     <div className="absolute bottom-full mb-1 bg-slate-900 border border-slate-700 text-white text-xs px-2 py-1 rounded hidden group-hover:block whitespace-nowrap z-30 pointer-events-none shadow-lg">
                                         {rowTicker} vs {tickers[cIdx]}: {cellValue.toFixed(2)}
                                         {!isDiagonal && (
                                             <span className={`ml-1.5 font-semibold ${rating.text}`}>({rating.label})</span>
                                         )}
                                     </div>
                                 </div>
                             );
                         })}
                     </React.Fragment>
                 ))}
             </div>
             
             {/* Legend */}
             <div className="mt-4 flex flex-wrap justify-center gap-3 text-[10px] text-fin-text-secondary">
                 <div className="flex items-center gap-1">
                     <div className={`w-3 h-3 rounded border ${RATING_STYLES.good.bg} ${RATING_STYLES.good.border}`}></div>
                     <span className={RATING_STYLES.good.text}>Good</span> (&lt; 0.3)
                 </div>
                 <div className="flex items-center gap-1">
                     <div className={`w-3 h-3 rounded border ${RATING_STYLES.normal.bg} ${RATING_STYLES.normal.border}`}></div>
                     <span className={RATING_STYLES.normal.text}>Normal</span> (0.3–0.7)
                 </div>
                 <div className="flex items-center gap-1">
                     <div className={`w-3 h-3 rounded border ${RATING_STYLES.bad.bg} ${RATING_STYLES.bad.border}`}></div>
                     <span className={RATING_STYLES.bad.text}>Bad</span> (&gt; 0.7)
                 </div>
             </div>
        </div>
    </motion.div>
  );
};

export default RiskHeatmap;
