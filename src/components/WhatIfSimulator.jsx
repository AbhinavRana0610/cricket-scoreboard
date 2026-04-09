import React, { useState, useEffect } from 'react';
import { Target, TrendingUp, Info, HelpCircle, Activity } from 'lucide-react';
import { calculateWinProbability, calculateProjectedScore } from '../utils/matchUtils';

const WhatIfSimulator = ({ currentScore, currentInsights }) => {
  const [nextOverRuns, setNextOverRuns] = useState(6);
  const [wicketFalls, setWicketFalls] = useState(false);
  const [simResults, setSimResults] = useState(null);

  useEffect(() => {
    // Current State
    const { runs, wickets, overs } = currentScore;
    const currentBalls = Math.floor(overs) * 6 + Math.round((overs % 1) * 10);
    
    // Simulate Next Over
    const simRuns = runs + nextOverRuns;
    const simWickets = wickets + (wicketFalls ? 1 : 0);
    const simBalls = currentBalls + 6;
    const simDecimalOvers = simBalls / 6;

    const simWinProb = calculateWinProbability(simRuns, simWickets, simDecimalOvers);
    const simProjected = calculateProjectedScore(simRuns, simDecimalOvers);

    setSimResults({
      winProb: simWinProb.batting,
      projected: simProjected
    });
  }, [nextOverRuns, wicketFalls, currentScore]);

  if (!simResults) return null;

  const winProbDiff = simResults.winProb - currentInsights.winProbability.batting;
  const projectedDiff = simResults.projected - currentInsights.projectedScore;

  return (
    <div className="bg-navy-800 rounded-2xl border border-white/5 p-6 mt-8 relative overflow-hidden group">
      <div className="flex items-center gap-2 mb-6">
        <HelpCircle className="w-4 h-4 text-cyan-accent" />
        <h3 className="text-sm font-black text-text-primary uppercase tracking-widest">What-If Simulator</h3>
      </div>

      <div className="space-y-8">
        {/* Controls */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] font-bold text-text-secondary uppercase tracking-widest">
              <span>Runs in next over</span>
              <span className="text-cyan-accent text-sm">{nextOverRuns} Runs</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="36" 
              value={nextOverRuns}
              onChange={(e) => setNextOverRuns(parseInt(e.target.value))}
              className="w-full h-1.5 bg-navy-900 rounded-lg appearance-none cursor-pointer accent-cyan-accent border border-white/5"
            />
          </div>

          <button 
            onClick={() => setWicketFalls(!wicketFalls)}
            className={`
              w-full py-3 px-4 rounded-xl border flex items-center justify-between transition-all duration-300
              ${wicketFalls 
                ? 'bg-rose-500/10 border-rose-500/50 text-rose-500' 
                : 'bg-navy-900 border-white/5 text-text-secondary hover:border-white/10'}
            `}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest">Wicket falls?</span>
            <div className={`w-8 h-4 rounded-full p-1 transition-colors ${wicketFalls ? 'bg-rose-500' : 'bg-gray-700'}`}>
              <div className={`w-2 h-2 rounded-full bg-white transition-transform ${wicketFalls ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
          </button>
        </div>

        {/* Results */}
        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-cyan-accent" />
              <span className="text-[9px] font-black text-text-secondary uppercase tracking-widest">Sim. Win Prob</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-text-primary">{simResults.winProb}%</span>
              <span className={`text-[10px] font-bold ${winProbDiff >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {winProbDiff >= 0 ? '+' : ''}{winProbDiff}%
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-3 h-3 text-blue-accent" />
              <span className="text-[9px] font-black text-text-secondary uppercase tracking-widest">Sim. Projected</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-text-primary">{simResults.projected}</span>
              <span className={`text-[10px] font-bold ${projectedDiff >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {projectedDiff >= 0 ? '+' : ''}{projectedDiff}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle indicator beam */}
      <div className="absolute top-0 right-0 h-1 w-24 bg-cyan-accent rounded-bl opacity-50 blur-[2px]"></div>
    </div>
  );
};

export default WhatIfSimulator;
