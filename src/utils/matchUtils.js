export const calculateWinProbability = (runs, wickets, overs) => {
  if (overs === 0) return { batting: 50, bowling: 50 };
  const crr = runs / overs;
  // Base logic: 50% + CRR effect - Wicket effect
  let battingProb = Math.min(95, Math.max(5, 45 + (crr * 5) - (wickets * 7)));
  
  // Late game adjustments
  if (overs > 15) {
    if (wickets > 7) battingProb -= 15;
    if (crr > 10) battingProb += 10;
  }

  return {
    batting: Math.round(battingProb),
    bowling: Math.round(100 - battingProb)
  };
};

export const calculateProjectedScore = (runs, overs) => {
  if (overs === 0) return 0;
  const crr = runs / overs;
  return Math.round(crr * 20);
};

export const calculateMomentum = (recentBalls) => {
  const ballLabels = recentBalls.map(b => b.label);
  const score = recentBalls.reduce((acc, ball) => {
    if (ball.label === '4') return acc + 4;
    if (ball.label === '6') return acc + 6;
    if (ball.label === 'W') return acc - 6;
    if (ball.label === '0') return acc - 1;
    return acc + (parseInt(ball.label) || 0);
  }, 0);

  let status = "Neutral";
  let insight = "Safe play from both sides.";

  if (score > 8) {
    status = "High";
    insight = "Gaining momentum with boundaries.";
  } else if (score < 0) {
    status = "Under Pressure";
    insight = "Wickets/Dots building pressure.";
  }

  return {
    status,
    insight,
    balls: ballLabels
  };
};

const COMMENTARY_TEMPLATES = {
  "0": [
    "Dot ball, good delivery.",
    "Beaten! Good line from the bowler.",
    "Solid defense, no run.",
    "Tries to guide it but finds the fielder."
  ],
  "1": [
    "Quick single taken.",
    "Nudged to the leg side for one.",
    "Pushed to long off to rotate the strike.",
    "Tucked away for a single."
  ],
  "2": [
    "Pushed into the gap for a brace.",
    "Good running, they've squeezed two here.",
    "Crisp drive through covers for two."
  ],
  "4": [
    "Cracked through covers for FOUR!",
    "That’s a classy boundary! Stand and deliver.",
    "Finds the gap beautifully! Four runs.",
    "Hammered! That went like a bullet."
  ],
  "6": [
    "Huge six! That's out of the park!",
    "Massive! He's cleared the ropes with ease.",
    "Into the stands! What a sensational hit.",
    "High and handsome! Six more to the total."
  ],
  "W": [
    "WICKET! Big breakthrough!",
    "He’s gone! That’s massive for the bowling side.",
    "Bowled him! Absolute peach of a delivery.",
    "Caught! Tries to go big but finds the man."
  ]
};

export const generateDynamicCommentary = (label) => {
  const templates = COMMENTARY_TEMPLATES[label] || ["Safe delivery, no drama."];
  return templates[Math.floor(Math.random() * templates.length)];
};
