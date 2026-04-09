import React from 'react';
import { User, Shield } from 'lucide-react';

const Scoreboard = ({ batters, bowlers, partnership, currentOvers }) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Batting Table */}
      <div className="bg-navy-800 rounded-2xl border border-white/5 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-white/5 bg-white/2">
          <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">Batting</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] border-b border-white/5">
                <th className="px-6 py-4">Batter</th>
                <th className="px-4 py-4 text-center">R</th>
                <th className="px-4 py-4 text-center">B</th>
                <th className="px-4 py-4 text-center">4s</th>
                <th className="px-4 py-4 text-center">6s</th>
                <th className="px-6 py-4 text-right">SR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {batters.map((batter, index) => (
                <tr key={index} className={`transition-colors ${batter.isStriker ? 'bg-cyan-accent/5' : 'hover:bg-white/2'}`}>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${batter.isStriker ? 'bg-cyan-accent/20 text-cyan-accent' : 'bg-navy-900 text-text-secondary'}`}>
                        <User className="w-4 h-4" />
                      </div>
                      <span className={`text-sm font-bold ${batter.isStriker ? 'text-cyan-accent' : 'text-text-primary'}`}>
                        {batter.name} {batter.isStriker && <span className="ml-1 text-[10px]">★</span>}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-5 text-center text-sm font-bold text-text-primary">{batter.runs}</td>
                  <td className="px-4 py-5 text-center text-sm text-text-secondary">{batter.balls}</td>
                  <td className="px-4 py-5 text-center text-sm text-text-secondary">{batter.fours}</td>
                  <td className="px-4 py-5 text-center text-sm text-text-secondary">{batter.sixes}</td>
                  <td className="px-6 py-5 text-right text-sm font-bold text-blue-accent">{batter.sr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Partnership */}
        <div className="bg-navy-800 rounded-2xl p-6 border border-white/5">
          <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] mb-4">Partnership</h3>
          <div className="flex flex-col">
            <span className="text-3xl font-black text-text-primary italic">
              {partnership.runs} <span className="text-xs font-bold text-text-secondary not-italic uppercase tracking-widest ml-1">Runs</span>
            </span>
            <span className="text-xs text-text-secondary mt-1 font-medium">{partnership.balls} balls faced</span>
          </div>
        </div>

        {/* Bowling Summary */}
        <div className="bg-navy-800 rounded-2xl p-6 border border-white/5">
          <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] mb-4">Bowling</h3>
          <div className="flex flex-col gap-4">
            {bowlers.map((bowler, index) => (
              <div key={index} className="flex justify-between items-center group">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-accent"></div>
                  <span className="text-sm font-bold text-text-primary group-hover:text-blue-accent transition-colors">{bowler.name}</span>
                </div>
                <div className="text-sm font-bold text-text-primary">
                  {bowler.wickets}-{bowler.runs} <span className="text-[10px] text-text-secondary ml-1 font-medium">({bowler.overs})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
