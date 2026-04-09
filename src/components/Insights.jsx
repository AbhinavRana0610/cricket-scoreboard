import React from 'react';
import { Target, TrendingUp, Zap } from 'lucide-react';

const InsightCard = ({ title, value, subtext, icon: Icon, colorClass }) => (
  <div className="bg-navy-800 rounded-2xl p-5 border border-white/5 transition-all duration-300 card-hover">
    <div className="flex items-center gap-2 mb-3">
      <Icon className={`w-3.5 h-3.5 ${colorClass}`} />
      <span className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">{title}</span>
    </div>
    <div className="flex flex-col">
      <span className="text-2xl font-black text-text-primary uppercase tracking-tighter">{value}</span>
      {subtext && <span className="text-[10px] font-medium text-text-secondary uppercase mt-1 tracking-widest">{subtext}</span>}
    </div>
  </div>
);

const Insights = ({ insights, momentum }) => {
  const getMomentumColor = (m) => {
    if (m === "High") return "text-cyan-accent";
    if (m === "Neutral") return "text-blue-accent";
    return "text-rose-400";
  };

  const status = typeof momentum === 'object' ? momentum.status : momentum;
  const teamName = momentum?.teamName || "Team";
  const insightText = momentum?.insight || "";
  const recentBalls = momentum?.balls || [];

  return (
    <div className="flex flex-col gap-5">
      {/* Momentum Indicator */}
      <div className="bg-navy-800 rounded-2xl p-5 border border-white/5 relative overflow-hidden group">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className={`w-3.5 h-3.5 ${getMomentumColor(status)}`} />
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">{teamName} Momentum</span>
            </div>
            <span className={`text-xs font-black uppercase tracking-widest ${getMomentumColor(status)}`}>{status}</span>
          </div>
          
          <div className="flex gap-1.5 mb-3">
            {recentBalls.map((ball, i) => (
              <span key={i} className={`
                text-[9px] font-black w-5 h-5 flex items-center justify-center rounded border border-white/5
                ${ball === 'W' ? 'bg-rose-500/20 text-rose-500' : ball === '4' || ball === '6' ? 'bg-cyan-accent/20 text-cyan-accent' : 'bg-navy-900 text-text-secondary'}
              `}>
                {ball}
              </span>
            ))}
          </div>
          
          <p className="text-[10px] font-medium text-text-secondary leading-tight italic bg-navy-900/50 p-2 rounded border border-white/5">
            "{insightText}"
          </p>
        </div>
        <div className={`absolute top-0 left-0 h-full w-1 ${getMomentumColor(status).replace('text', 'bg')} opacity-50`}></div>
      </div>

      <div className="bg-navy-800 rounded-2xl p-5 border border-white/5">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">Win Probability</span>
        </div>
        <div className="h-6 w-full flex rounded-lg overflow-hidden bg-navy-900 p-1 border border-white/5">
          <div 
            className="h-full bg-cyan-accent rounded-sm transition-all duration-1000 flex items-center justify-center" 
            style={{ width: `${insights.winProbability.batting}%` }}
          >
            {insights.winProbability.batting > 20 && <span className="text-[8px] font-black text-navy-900 uppercase">GT {insights.winProbability.batting}%</span>}
          </div>
          <div 
            className="h-full bg-rose-500 rounded-sm transition-all duration-1000 flex items-center justify-center opacity-80" 
            style={{ width: `${insights.winProbability.bowling}%` }}
          >
             {insights.winProbability.bowling > 20 && <span className="text-[8px] font-black text-white uppercase">CSK {insights.winProbability.bowling}%</span>}
          </div>
        </div>
      </div>

      <InsightCard 
        title="Projected" 
        value={insights.projectedScore} 
        subtext="Final Score Est." 
        icon={TrendingUp} 
        colorClass="text-cyan-accent"
      />

      <InsightCard 
        title="Required RR" 
        value="N/A" 
        subtext="Target Stage" 
        icon={Target} 
        colorClass="text-blue-accent"
      />
    </div>
  );
};

export default Insights;
