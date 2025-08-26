import React, { useState, useCallback } from 'react';
import { Menu as MenuIcon } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Transaction, AppState } from './types';
import Menu from './components/Menu';
import CounterInterface from './components/CounterInterface';
import CurrencySelector from './components/CurrencySelector';
import History from './components/History';
import AboutUs from './components/AboutUs';
import Recommendations from './components/Recommendations';

const initialState: AppState = {
  transactions: [],
  currency: '$',
  balance: 0,
};

function App() {
  const [appState, setAppState] = useLocalStorage<AppState>('expenseTracker', initialState);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState<string>('home');

  const addTransaction = useCallback((amount: number, type: 'expense' | 'income') => {
    const now = new Date();
    const transaction: Transaction = {
      id: Date.now().toString(),
      amount,
      type,
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      timestamp: now.getTime(),
    };

    setAppState(prev => ({
      ...prev,
      transactions: [transaction, ...prev.transactions],
      balance: type === 'expense' 
        ? prev.balance - amount 
        : prev.balance + amount,
    }));
  }, [setAppState]);

  const handleCurrencyChange = useCallback((currency: string) => {
    setAppState(prev => ({ ...prev, currency }));
  }, [setAppState]);

  const handleMenuNavigate = useCallback((section: string) => {
    setCurrentView(section);
  }, []);

  const handleBackToHome = useCallback(() => {
    setCurrentView('home');
  }, []);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'currency':
        return (
          <CurrencySelector
            selectedCurrency={appState.currency}
            onSelect={handleCurrencyChange}
            onBack={handleBackToHome}
          />
        );
      case 'history':
        return (
          <History
            transactions={appState.transactions}
            currency={appState.currency}
            onBack={handleBackToHome}
          />
        );
      case 'about':
        return <AboutUs onBack={handleBackToHome} />;
      case 'recommendations':
        return (
          <Recommendations
            transactions={appState.transactions}
            currency={appState.currency}
            onBack={handleBackToHome}
          />
        );
      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <div className="relative bg-white shadow-sm">
              <div className="flex items-center justify-between px-6 py-4">
                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <MenuIcon size={24} className="text-gray-600" />
                </button>
                
                <h1 className="text-xl font-bold text-gray-900">Expense Tracker</h1>
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Balance:</span>
                  <span className={`font-bold ${appState.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {appState.currency}{Math.abs(appState.balance).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="p-6">
              <div className="max-w-2xl mx-auto">
                <CounterInterface
                  currency={appState.currency}
                  onAddTransaction={addTransaction}
                />
              </div>
            </div>

            {/* Recent Transactions Preview */}
            {appState.transactions.length > 0 && (
              <div className="p-6">
                <div className="max-w-2xl mx-auto">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
                      <button
                        onClick={() => setCurrentView('history')}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        View All
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      {appState.transactions.slice(0, 3).map((transaction) => (
                        <div key={transaction.id} className="flex items-center justify-between py-2">
                          <div>
                            <span className="capitalize text-gray-900 font-medium">
                              {transaction.type}
                            </span>
                            <span className="text-sm text-gray-500 ml-2">
                              {transaction.time}
                            </span>
                          </div>
                          <span className={`font-bold ${
                            transaction.type === 'expense' ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {transaction.type === 'expense' ? '-' : '+'}
                            {appState.currency}{transaction.amount.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <>
      {renderCurrentView()}
      <Menu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleMenuNavigate}
      />
    </>
  );
}

export default App;