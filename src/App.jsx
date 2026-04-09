import React from 'react';
import Header from './components/Header';
import Timeline from './components/Timeline';
import Scoreboard from './components/Scoreboard';
import Insights from './components/Insights';
import Commentary from './components/Commentary';
import WhatIfSimulator from './components/WhatIfSimulator';
import matchData from './data/matchData.json';
import useMatchSimulation from './hooks/useMatchSimulation';
import { Play, Pause } from 'lucide-react';

function App() {
  const { matchState, isSimulating, startSimulation, stopSimulation } = useMatchSimulation(matchData.match);

  return (
    <div className="min-h-screen bg-navy-900 text-text-primary selection:bg-cyan-accent/20 pb-20">
      <Header match={matchState} />
      
      {/* Simulation Controls */}
      <div className="flex justify-center -mt-6 relative z-20">
        <button 
          onClick={isSimulating ? stopSimulation : startSimulation}
          className={`
            flex items-center gap-3 px-10 py-4 rounded-xl font-bold uppercase tracking-widest text-[10px]
            transition-all duration-300 border
            ${isSimulating 
              ? 'bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20' 
              : 'bg-cyan-accent text-navy-900 border-cyan-accent hover:bg-cyan-accent shadow-[0_0_20px_rgba(34,211,238,0.2)]'}
          `}
        >
          {isSimulating ? (
            <>
              <Pause className="w-3.5 h-3.5 fill-rose-500" /> Pause Match
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-navy-900" /> Start Match Simulation
            </>
          )}
        </button>
      </div>

      <main className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel - Timeline */}
          <section className="lg:col-span-2 order-2 lg:order-1">
            <Timeline timeline={matchState.timeline} />
          </section>

          {/* Center Panel - Main Scoreboard */}
          <section className="lg:col-span-7 order-1 lg:order-2">
            <Scoreboard 
              batters={matchState.batters} 
              bowlers={matchState.bowlers} 
              partnership={matchState.partnership}
              currentOvers={matchState.currentScore.overs}
            />
            
            {/* Expanded Commentary Integration */}
            <div className="mt-12 pt-12 border-t border-white/5">
              <Commentary commentary={matchState.commentary} />
            </div>
          </section>

          {/* Right Panel - Insights + WhatIf */}
          <section className="lg:col-span-3 order-3 space-y-8">
            <Insights insights={matchState.insights} momentum={matchState.momentum} />
            <WhatIfSimulator currentScore={matchState.currentScore} currentInsights={matchState.insights} />
          </section>
        </div>
      </main>

      <footer className="mt-20 py-12 border-t border-white/5 bg-navy-800/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="text-xl font-black tracking-tighter text-text-primary mb-1">STRIKE<span className="text-cyan-accent">CRIC</span></div>
            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">Broadcast Quality Scoreboard</p>
          </div>
          <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest italic">Live Simulation Engine v2.0</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
