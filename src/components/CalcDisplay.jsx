import React from 'react';

// Calculator screen display component
const CalcDisplay = ({ input, result }) => {
  return (
    <div className="bg-slate-900 text-white p-5 rounded-2xl mb-4 text-right overflow-hidden shadow-inner">
      <div className="text-slate-400 text-sm font-mono h-6 truncate">
        {input || '0'}
      </div>
      <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-emerald-400 truncate mt-1">
        {result !== '' ? result : '0'}
      </div>
    </div>
  );
};

export default CalcDisplay;
