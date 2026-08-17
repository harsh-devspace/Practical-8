import React from 'react';

// CalcButton component with variant color support
const CalcButton = ({ label, onClick, variant = 'number', className = '' }) => {
  const getStyle = () => {
    switch (variant) {
      case 'operator':
        return 'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800';
      case 'action':
        return 'bg-rose-100 text-rose-700 hover:bg-rose-200 active:bg-rose-300';
      case 'equal':
        return 'bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800';
      case 'helper':
        return 'bg-slate-200 text-slate-700 hover:bg-slate-300 active:bg-slate-400';
      case 'number':
      default:
        return 'bg-slate-100 text-slate-800 hover:bg-slate-200 active:bg-slate-300';
    }
  };

  return (
    <button
      onClick={() => onClick(label)}
      className={`h-14 rounded-2xl font-bold text-lg flex items-center justify-center transition-all duration-150 shadow-sm active:scale-95 ${getStyle()} ${className}`}
    >
      {label}
    </button>
  );
};

export default CalcButton;
