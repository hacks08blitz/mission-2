import React from 'react';
import { Coins, Target } from 'lucide-react';

interface MissionIntroProps {
  onStart: () => void;
}

export const MissionIntro: React.FC<MissionIntroProps> = ({ onStart }) => {
  return (
    <div className="card max-w-3xl mx-auto text-center">
      <div className="mb-8">
        <div className="flex justify-center mb-6">
          <div className="bg-yellow-400 rounded-full p-4">
            <Coins className="w-12 h-12 text-navy-900" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-4">
          Super Savings
        </h1>
        
        <div className="flex items-center justify-center space-x-2 mb-6">
          <Target className="w-5 h-5 text-yellow-400" />
          <span className="text-yellow-400 font-semibold">Mission 2</span>
        </div>
      </div>

      <div className="bg-navy-700 rounded-xl p-6 mb-8">
        <p className="text-lg text-gray-300 leading-relaxed">
          "Savings isn't just about storing money — it's about choosing wisely where to direct it. 
          Should you invest in speed, comfort, branding, or tools? Let's find out what pays off."
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-navy-700 rounded-lg p-4">
          <div className="text-2xl mb-2">🎯</div>
          <h3 className="font-semibold text-white mb-2">Strategic Thinking</h3>
          <p className="text-sm text-gray-300">Learn to prioritize long-term value over short-term comfort</p>
        </div>
        
        <div className="bg-navy-700 rounded-lg p-4">
          <div className="text-2xl mb-2">⏰</div>
          <h3 className="font-semibold text-white mb-2">Delayed Gratification</h3>
          <p className="text-sm text-gray-300">Develop patience for investments that compound over time</p>
        </div>
        
        <div className="bg-navy-700 rounded-lg p-4">
          <div className="text-2xl mb-2">📈</div>
          <h3 className="font-semibold text-white mb-2">Resource Allocation</h3>
          <p className="text-sm text-gray-300">Master the art of directing money where it matters most</p>
        </div>
      </div>

      <div className="text-center">
        <button 
          onClick={onStart}
          className="btn-primary text-lg px-8 py-4"
        >
          Start Mission
        </button>
      </div>
    </div>
  );
};