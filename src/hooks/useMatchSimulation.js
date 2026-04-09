import { useState, useEffect, useRef, useCallback } from 'react';
import { 
  calculateWinProbability, 
  calculateProjectedScore, 
  calculateMomentum, 
  generateDynamicCommentary 
} from '../utils/matchUtils';

const BALL_EVENTS = [
  { type: "run", runs: 0, label: "0" },
  { type: "run", runs: 1, label: "1" },
  { type: "run", runs: 2, label: "2" },
  { type: "four", runs: 4, label: "4" },
  { type: "six", runs: 6, label: "6" },
  { type: "wicket", runs: 0, label: "W" },
  { type: "run", runs: 0, label: "0" },
];

const useMatchSimulation = (initialData) => {
  const [matchState, setMatchState] = useState({
    ...initialData,
    momentum: {
      status: "Neutral",
      insight: "Ready for first ball.",
      balls: [],
      teamName: initialData.battingTeam
    }
  });
  const [isSimulating, setIsSimulating] = useState(false);
  const intervalRef = useRef(null);

  const simulateBall = useCallback(() => {
    setMatchState(prev => {
      const { currentScore, batters, timeline, commentary, bowlers, insights } = prev;
      
      if (currentScore.overs >= 20 || currentScore.wickets >= 10) {
        setIsSimulating(false);
        return prev;
      }

      // 1. Pick random event
      const event = BALL_EVENTS[Math.floor(Math.random() * BALL_EVENTS.length)];
      
      // 2. Update Overs
      let newBalls = Math.round((currentScore.overs % 1) * 10) + 1;
      let newOversNum = Math.floor(currentScore.overs);
      if (newBalls === 6) {
        newOversNum += 1;
        newBalls = 0;
      }
      const newOvers = parseFloat(`${newOversNum}.${newBalls}`);
      const decimalOvers = newOversNum + newBalls/6;

      // 3. Update Score & Wickets
      const newRuns = currentScore.runs + event.runs;
      const newWickets = currentScore.wickets + (event.type === 'wicket' ? 1 : 0);
      const newRR = decimalOvers > 0 ? (newRuns / decimalOvers).toFixed(2) : 0;

      // 4. Update Batters
      const newBatters = [...batters];
      const strikerIndex = newBatters.findIndex(b => b.isStriker);
      if (strikerIndex !== -1) {
        newBatters[strikerIndex].runs += event.runs;
        newBatters[strikerIndex].balls += 1;
        if (event.runs === 4) newBatters[strikerIndex].fours += 1;
        if (event.runs === 6) newBatters[strikerIndex].sixes += 1;
        newBatters[strikerIndex].sr = parseFloat(((newBatters[strikerIndex].runs / newBatters[strikerIndex].balls) * 100).toFixed(2));

        if (event.type === 'wicket') {
          newBatters[strikerIndex] = {
            name: `New Batter ${newWickets + 2}`, // Simulating entry
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0,
            sr: 0,
            isStriker: true
          };
        } else if (event.runs % 2 !== 0 || newBalls === 0) {
          newBatters.forEach(b => b.isStriker = !b.isStriker);
        }
      }

      // 5. Update Bowler
      const newBowlers = [...bowlers];
      const bowlerIndex = newOversNum % 2; 
      if (newBowlers[bowlerIndex]) {
        newBowlers[bowlerIndex].runs += event.runs;
        newBowlers[bowlerIndex].wickets += (event.type === 'wicket' ? 1 : 0);
        
        let bBalls = Math.round((newBowlers[bowlerIndex].overs % 1) * 10) + 1;
        let bOvers = Math.floor(newBowlers[bowlerIndex].overs);
        if (bBalls === 6) {
          bOvers += 1;
          bBalls = 0;
        }
        newBowlers[bowlerIndex].overs = parseFloat(`${bOvers}.${bBalls}`);
        const totalBowlerOvers = bOvers + bBalls/6;
        newBowlers[bowlerIndex].economy = totalBowlerOvers > 0 ? parseFloat((newBowlers[bowlerIndex].runs / totalBowlerOvers).toFixed(1)) : 0;
      }

      // 6. Update Timeline
      const newTimeline = [{ label: event.label, id: Date.now() }, ...timeline.slice(0, 11)];

      // 7. Update Commentary
      const newCommentary = [
        { 
          id: Date.now() + 1,
          over: newOvers, 
          text: generateDynamicCommentary(event.label),
          event: event.label // Tracking for UI effects
        },
        ...commentary.slice(0, 19)
      ];

      // 8. Update Insights & Momentum
      const newWinProb = calculateWinProbability(newRuns, newWickets, decimalOvers);
      const newProjected = calculateProjectedScore(newRuns, decimalOvers);
      const momentumData = calculateMomentum(newTimeline.slice(0, 6));
      const newMomentum = {
        ...momentumData,
        teamName: matchState.battingTeam
      };

      return {
        ...prev,
        currentScore: {
          ...currentScore,
          runs: newRuns,
          wickets: newWickets,
          overs: newOvers,
          runRate: newRR
        },
        batters: newBatters,
        bowlers: newBowlers,
        timeline: newTimeline,
        commentary: newCommentary,
        momentum: newMomentum,
        insights: {
          ...insights,
          winProbability: newWinProb,
          projectedScore: newProjected
        }
      };
    });
  }, []);

  useEffect(() => {
    if (isSimulating) {
      intervalRef.current = setInterval(simulateBall, 2500);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isSimulating, simulateBall]);

  const startSimulation = () => setIsSimulating(true);
  const stopSimulation = () => setIsSimulating(false);

  return { matchState, isSimulating, startSimulation, stopSimulation };
};

export default useMatchSimulation;
