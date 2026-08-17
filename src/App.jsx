import React, { useState } from 'react';
import CalcDisplay from './components/CalcDisplay';
import CalcButton from './components/CalcButton';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  // Handle number and operator button clicks
  const handleClick = (value) => {
    // If an error or calculated result is currently displayed, start fresh
    if (result !== '' && ['+', '-', '*', '/'].indexOf(value) === -1 && input === '') {
      setInput(value);
      setResult('');
      return;
    }
    setInput((prev) => prev + value);
  };

  // Clear all states
  const handleClear = () => {
    setInput('');
    setResult('');
  };

  // Backspace single character
  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  // Safe arithmetic calculation using Function constructor
  const handleCalculate = () => {
    if (!input) return;
    try {
      // Basic sanitization: allow only digits and mathematical operators
      if (/^[0-9+\-*/. %()]+$/.test(input)) {
        // eslint-disable-next-line no-new-func
        const evaluated = Function(`'use strict'; return (${input})`)();
        setResult(String(Number.isFinite(evaluated) ? evaluated : 'Error'));
      } else {
        setResult('Invalid Input');
      }
    } catch {
      setResult('Error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-slate-200 p-6">
        {/* Header */}
        <div className="text-center mb-4">
          <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-100 mb-1.5">
            Practical 8: Calculator
          </span>
          <h1 className="text-xl font-bold text-slate-800">React Calculator</h1>
        </div>

        {/* Display */}
        <CalcDisplay input={input} result={result} />

        {/* Button Keypad */}
        <div className="grid grid-cols-4 gap-2.5">
          <CalcButton label="C" onClick={handleClear} variant="action" />
          <CalcButton label="⌫" onClick={handleBackspace} variant="helper" />
          <CalcButton label="%" onClick={handleClick} variant="helper" />
          <CalcButton label="/" onClick={handleClick} variant="operator" />

          <CalcButton label="7" onClick={handleClick} />
          <CalcButton label="8" onClick={handleClick} />
          <CalcButton label="9" onClick={handleClick} />
          <CalcButton label="*" onClick={handleClick} variant="operator" />

          <CalcButton label="4" onClick={handleClick} />
          <CalcButton label="5" onClick={handleClick} />
          <CalcButton label="6" onClick={handleClick} />
          <CalcButton label="-" onClick={handleClick} variant="operator" />

          <CalcButton label="1" onClick={handleClick} />
          <CalcButton label="2" onClick={handleClick} />
          <CalcButton label="3" onClick={handleClick} />
          <CalcButton label="+" onClick={handleClick} variant="operator" />

          <CalcButton label="0" onClick={handleClick} className="col-span-2" />
          <CalcButton label="." onClick={handleClick} />
          <CalcButton label="=" onClick={handleCalculate} variant="equal" />
        </div>
      </div>
    </div>
  );
}

export default App;
