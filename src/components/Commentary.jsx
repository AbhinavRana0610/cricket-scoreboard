import React from 'react';
import { MessageCircle } from 'lucide-react';

const Commentary = ({ commentary }) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 px-2">
        <MessageCircle className="w-4 h-4 text-cyan-accent" />
        <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">Live Commentary</h3>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto max-h-[450px] pr-2 custom-scrollbar">
        {commentary.map((item, index) => (
          <div key={item.id || index} className={`
            flex gap-4 p-4 rounded-xl border transition-all duration-300
            ${index === 0 ? 'bg-navy-800 border-cyan-accent/30 shadow-lg' : 'bg-transparent border-transparent hover:bg-navy-800/50'}
          `}>
            <div className={`
              text-[10px] font-black h-fit px-2 py-1 rounded border whitespace-nowrap
              ${index === 0 ? 'bg-cyan-accent text-navy-900 border-cyan-accent' : 'bg-navy-800 text-text-secondary border-white/5'}
            `}>
              {item.over}
            </div>
            <p className={`text-sm leading-relaxed ${index === 0 ? 'text-text-primary font-bold' : 'text-text-secondary font-medium'}`}>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Commentary;
