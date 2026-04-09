import React, { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';

const Header = ({ match }) => {
  const [pulse, setPulse] = useState(false);
  const { runs, wickets, overs, runRate } = match.currentScore;

  useEffect(() => {
    setPulse(true);
    const timer = setTimeout(() => setPulse(false), 400);
    return () => clearTimeout(timer);
  }, [runs, wickets]);

  return (
    <header className="w-full bg-navy-900 border-b border-white/5 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-4 bg-navy-800 px-4 py-1.5 rounded-full border border-white/5">
          <Trophy className="w-3.5 h-3.5 text-cyan-accent" />
          <span className="text-[10px] font-bold text-cyan-accent uppercase tracking-[0.2em]">{match.status}</span>
        </div>
        
        <div className="mb-2">
          <h1 className="text-xl font-bold text-text-primary tracking-tight">{match.title}</h1>
          <p className="text-xs text-text-secondary mt-1">{match.venue}</p>
        </div>

        <div className="flex flex-col items-center mt-6">
          <div className={`flex items-baseline gap-4 transition-all duration-300 ${pulse ? 'scale-110 text-cyan-accent' : 'text-text-primary'}`}>
            <span className="text-7xl md:text-8xl font-black tracking-tighter">
              {runs}/{wickets}
            </span>
            <span className="text-2xl md:text-3xl font-bold text-text-secondary">
              {overs}
            </span>
          </div>
          
          <div className="flex items-center gap-6 mt-4">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest px-3 py-1 bg-cyan-accent/10 rounded-full border border-cyan-accent/20 mb-1">Batting 🏏</span>
              <span className="text-sm font-black text-text-primary uppercase tracking-tighter">{match.battingTeam}</span>
            </div>
            <div className="h-10 w-px bg-white/5 mx-2"></div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest px-3 py-1 bg-rose-500/10 rounded-full border border-rose-500/20 mb-1">Bowling 🎯</span>
              <span className="text-sm font-black text-text-primary uppercase tracking-tighter">{match.bowlingTeam}</span>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-white/5 w-24">
            <div className="flex flex-col items-center">
              <span className="text-[8px] font-bold text-text-secondary uppercase tracking-[0.2em]">Current RR</span>
              <span className="text-lg font-black text-cyan-accent">{runRate}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
