import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface CounterInterfaceProps {
  currency: string;
  onAddTransaction: (amount: number, type: 'expense' | 'income') => void;
}

const CounterInterface: React.FC<CounterInterfaceProps> = ({ currency, onAddTransaction }) => {
  const [amount, setAmount] = useState(0);

  const handleIncrement = (value: number) => {
    setAmount(prev => Math.max(0, prev + value));
  };

  const handleAddExpense = () => {
    if (amount > 0) {
      onAddTransaction(amount, 'expense');
      setAmount(0);
    }
  };

  const handleAddIncome = () => {
    if (amount > 0) {
      onAddTransaction(amount, 'income');
      setAmount(0);
    }
  };

  const incrementValues = [1, 5, 10, 25, 50, 100];

  return (
    <div className="space-y-8 transition-colors duration-300">
      {/* Amount Display */}
      <div className="text-center">
        <div className="text-6xl md:text-8xl font-bold text-gray-800 dark:text-white mb-4">
          {currency}{amount.toFixed(2)}
        </div>
        <p className="text-gray-600 dark:text-gray-400">Tap buttons below to set amount</p>
      </div>

      {/* Quick Amount Buttons */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {incrementValues.map((value) => (
          <button
            key={value}
            onClick={() => handleIncrement(value)}
            className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 rounded-xl p-4 text-center transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              +{currency}{value}
            </span>
          </button>
        ))}
      </div>

      {/* Main Counter Controls */}
      <div className="flex items-center justify-center space-x-8">
        <button
          onClick={() => setAmount(Math.max(0, amount - 1))}
          className="w-16 h-16 bg-red-100 hover:bg-red-200 text-red-600 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-lg"
        >
          <Minus size={24} />
        </button>
        
        <div className="flex flex-col items-center space-y-2">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value) || 0))}
            className="w-32 text-center text-2xl font-bold border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg p-2 focus:border-blue-500 focus:outline-none"
            min="0"
            step="0.01"
          />
          <p className="text-sm text-gray-500 dark:text-gray-400">Manual entry</p>
        </div>
        
        <button
          onClick={() => setAmount(amount + 1)}
          className="w-16 h-16 bg-green-100 hover:bg-green-200 text-green-600 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-lg"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={handleAddExpense}
          disabled={amount <= 0}
          className="bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
        >
          <Minus size={20} />
          <span>Add Expense</span>
        </button>
        
        <button
          onClick={handleAddIncome}
          disabled={amount <= 0}
          className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
        >
          <Plus size={20} />
          <span>Add Income</span>
        </button>
      </div>
    </div>
  );
};

export default CounterInterface;