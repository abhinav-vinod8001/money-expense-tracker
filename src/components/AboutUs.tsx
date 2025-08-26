import React from 'react';
import { ArrowLeft, Code, Heart, Target } from 'lucide-react';

interface AboutUsProps {
  onBack: () => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onBack }) => {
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
          <h1 className="ml-3 text-xl font-bold text-gray-900">About Us</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* App Introduction */}
        <div className="bg-white rounded-xl p-8 shadow-sm text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart size={32} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Expense Tracker</h2>
          <p className="text-gray-600 leading-relaxed">
            A simple, intuitive, and powerful expense tracking application designed to help you 
            take control of your finances. Track your daily expenses and income with just a few taps, 
            and gain valuable insights into your spending patterns.
          </p>
        </div>

        {/* Features */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <Target size={24} className="text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">Key Features</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Quick Entry</h4>
                  <p className="text-sm text-gray-600">Add expenses and income with a simple counter interface</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Multi-Currency</h4>
                  <p className="text-sm text-gray-600">Support for multiple international currencies</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Detailed History</h4>
                  <p className="text-sm text-gray-600">View transactions by month with comprehensive stats</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Smart Insights</h4>
                  <p className="text-sm text-gray-600">Get personalized recommendations based on your spending</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Offline Storage</h4>
                  <p className="text-sm text-gray-600">All data stored locally for privacy and speed</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Responsive Design</h4>
                  <p className="text-sm text-gray-600">Works seamlessly on all devices</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Developer Info */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <Code size={24} className="text-purple-600" />
            <h3 className="text-xl font-bold text-gray-900">Development</h3>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code size={32} className="text-white" />
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              This application was built with modern web technologies including React, TypeScript, 
              and Tailwind CSS. It follows best practices for performance, accessibility, and user experience.
            </p>
            <p className="text-sm text-gray-500">
              Built with ❤️ for better financial management
            </p>
          </div>
        </div>

        {/* Version Info */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white text-center">
          <p className="font-semibold mb-2">Expense Tracker v1.0</p>
          <p className="text-sm opacity-90">
            © 2025 • Built for simple and effective expense tracking
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;