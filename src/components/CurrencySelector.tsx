import React from 'react';
import { Check, ArrowLeft } from 'lucide-react';
import { currencies } from '../data/currencies';

interface CurrencySelectorProps {
  selectedCurrency: string;
  onSelect: (currency: string) => void;
  onBack: () => void;
}

const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  selectedCurrency,
  onSelect,
  onBack,
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="flex items-center px-6 py-4">
          <button
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <h1 className="ml-3 text-xl font-bold text-gray-900">Select Currency</h1>
        </div>
      </div>

      {/* Currency List */}
      <div className="p-6">
        <div className="bg-white rounded-xl shadow-sm">
          {currencies.map((currency, index) => (
            <button
              key={currency.code}
              onClick={() => onSelect(currency.symbol)}
              className={`w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors ${
                index !== currencies.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  {currency.symbol}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{currency.name}</h3>
                  <p className="text-sm text-gray-500">{currency.code}</p>
                </div>
              </div>
              {selectedCurrency === currency.symbol && (
                <Check size={20} className="text-blue-600" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CurrencySelector;