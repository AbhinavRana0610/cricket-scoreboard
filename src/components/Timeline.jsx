import React from 'react';
import { motion } from 'framer-motion';

const Timeline = ({ timeline }) => {
  const getBallStyle = (ball) => {
    switch (ball) {
      case 'W': return 'bg-rose-500 text-white font-black border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.3)]';
      case '4': 
      case '6': return 'bg-cyan-accent text-navy-900 font-black border-cyan-accent shadow-[0_0_15px_rgba(34,211,238,0.3)]';
      default: return 'bg-navy-800 text-text-secondary border-white/5';
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">Recent Balls</h3>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-2 gap-3">
        {timeline.map((event, index) => {
          const label = typeof event === 'object' ? event.label : event;
          const id = typeof event === 'object' ? event.id : index;
          return (
            <motion.div
              key={id}
              layout
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`
                h-12 w-full rounded-xl border flex items-center justify-center text-sm
                transition-all duration-300
                ${getBallStyle(label)}
              `}
            >
              {label}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
