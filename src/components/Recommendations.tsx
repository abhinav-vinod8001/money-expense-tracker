import React, { useMemo } from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';
import { Transaction } from '../types';

interface RecommendationsProps {
  transactions: Transaction[];
  currency: string;
  onBack: () => void;
}

const Recommendations: React.FC<RecommendationsProps> = ({ transactions, currency, onBack }) => {
  const insights = useMemo(() => {
    if (transactions.length === 0) {
      return {
        totalSpent: 0,
        averageDaily: 0,
        recommendations: [],
        monthlyTrend: 'stable'
      };
    }

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const recentTransactions = transactions.filter(t => t.timestamp > thirtyDaysAgo.getTime());
    
    const totalSpent = recentTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalIncome = recentTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const averageDaily = totalSpent / 30;
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalSpent) / totalIncome) * 100 : 0;

    const recommendations: Array<{ type: 'warning' | 'success' | 'info'; title: string; description: string; icon: any }> = [];

    // Spending analysis
    if (totalSpent > totalIncome * 0.8) {
      recommendations.push({
        type: 'warning',
        title: 'High Spending Alert',
        description: `You've spent ${currency}${totalSpent.toFixed(2)} in the last 30 days, which is ${((totalSpent/totalIncome) * 100).toFixed(1)}% of your income.`,
        icon: AlertTriangle
      });
    }

    // Savings rate
    if (savingsRate < 20 && totalIncome > 0) {
      recommendations.push({
        type: 'warning',
        title: 'Improve Your Savings Rate',
        description: `Your current savings rate is ${savingsRate.toFixed(1)}%. Financial experts recommend saving at least 20% of your income.`,
        icon: TrendingDown
      });
    } else if (savingsRate >= 20) {
      recommendations.push({
        type: 'success',
        title: 'Great Savings Habits!',
        description: `Excellent! You're saving ${savingsRate.toFixed(1)}% of your income. Keep up the good work!`,
        icon: CheckCircle
      });
    }

    // Daily spending
    if (averageDaily > 50) {
      recommendations.push({
        type: 'info',
        title: 'Daily Spending Awareness',
        description: `You spend an average of ${currency}${averageDaily.toFixed(2)} per day. Consider tracking where most of this goes.`,
        icon: Lightbulb
      });
    }

    // Transaction frequency
    if (recentTransactions.length > 100) {
      recommendations.push({
        type: 'info',
        title: 'Frequent Transactions',
        description: 'You have many small transactions. Consider consolidating purchases or using a weekly budget.',
        icon: TrendingUp
      });
    }

    // General tips
    recommendations.push({
      type: 'info',
      title: 'Budget Planning Tip',
      description: 'Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings and debt repayment.',
      icon: Lightbulb
    });

    return {
      totalSpent,
      averageDaily,
      recommendations,
      monthlyTrend: totalSpent > averageDaily * 35 ? 'increasing' : totalSpent < averageDaily * 25 ? 'decreasing' : 'stable'
    };
  }, [transactions, currency]);

  const getIconColor = (type: string) => {
    switch (type) {
      case 'warning': return 'text-amber-600';
      case 'success': return 'text-green-600';
      default: return 'text-blue-600';
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-amber-100';
      case 'success': return 'bg-green-100';
      default: return 'bg-blue-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm transition-colors duration-300">
        <div className="flex items-center px-6 py-4">
          <button
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600 dark:text-gray-300" />
          </button>
          <h1 className="ml-3 text-xl font-bold text-gray-900 dark:text-white">Spending Insights</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">30-Day Spending</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {currency}{insights.totalSpent.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <TrendingDown className="text-red-600" size={24} />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Daily Average</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {currency}{insights.averageDaily.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm transition-colors duration-300">
          <div className="p-6 border-b border-gray-100 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Personalized Recommendations
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Based on your spending patterns from the last 30 days
            </p>
          </div>
          
          {insights.recommendations.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb size={24} className="text-gray-400 dark:text-gray-500" />
              </div>
              <p className="text-gray-500 dark:text-gray-400">No recommendations available yet</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                Start tracking your expenses to get personalized insights
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {insights.recommendations.map((rec, index) => {
                const Icon = rec.icon;
                return (
                  <div key={index} className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${getBgColor(rec.type)}`}>
                        <Icon size={20} className={getIconColor(rec.type)} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                          {rec.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                          {rec.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <Lightbulb size={24} />
            <h3 className="text-lg font-semibold">Quick Financial Tips</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p>• Review your expenses weekly</p>
              <p>• Set monthly spending limits</p>
              <p>• Track both needs and wants</p>
            </div>
            <div className="space-y-2">
              <p>• Build an emergency fund</p>
              <p>• Use the envelope method for budgeting</p>
              <p>• Celebrate small financial wins</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;