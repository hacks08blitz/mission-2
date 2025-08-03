import React from 'react';
import { Trophy, Target, TrendingUp } from 'lucide-react';

interface ResultsScreenProps {
  score: number;
  total: number;
  onNextMission: () => void;
  onRetry: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  score,
  total,
  onNextMission,
  onRetry
}) => {
  const percentage = Math.round((score / total) * 100);
  
  const getPerformanceMessage = () => {
    if (percentage >= 80) {
      return {
        title: "Excellent Financial Thinking! 🎉",
        message: "You've mastered the art of strategic saving. Your future self will thank you!",
        icon: <Trophy className="w-16 h-16 text-yellow-400" />
      };
    } else if (percentage >= 60) {
      return {
        title: "Good Progress! 👍",
        message: "You're developing solid financial instincts. Keep practicing to sharpen your skills!",
        icon: <Target className="w-16 h-16 text-blue-400" />
      };
    } else {
      return {
        title: "Keep Learning! 💪",
        message: "Financial literacy takes practice. Review the explanations and try again!",
        icon: <TrendingUp className="w-16 h-16 text-green-400" />
      };
    }
  };

  const performance = getPerformanceMessage();

  return (
    <div className="card max-w-2xl mx-auto text-center">
      <div className="mb-8">
        {performance.icon}
      </div>
      
      <h2 className="text-3xl font-bold text-white mb-4">
        Mission Complete!
      </h2>
      
      <div className="mb-6">
        <div className="text-6xl font-bold text-yellow-400 mb-2">
          {score}/{total}
        </div>
        <div className="text-xl text-gray-300">
          {percentage}% Correct
        </div>
      </div>

      <div className="bg-navy-700 rounded-xl p-6 mb-8">
        <h3 className="text-xl font-semibold text-white mb-3">
          {performance.title}
        </h3>
        <p className="text-gray-300">
          {performance.message}
        </p>
      </div>

      <div className="bg-navy-700 rounded-xl p-6 mb-8">
        <h4 className="font-semibold text-white mb-3">Key Takeaways:</h4>
        <ul className="text-left text-gray-300 space-y-2">
          <li>• Prioritize tools that accelerate learning and productivity</li>
          <li>• Invest in assets that provide long-term value over comfort</li>
          <li>• Build your digital presence - it compounds over time</li>
          <li>• Choose real-world experience over isolated practice</li>
          <li>• Education and skills yield career-long returns</li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {percentage < 80 && (
          <button 
            onClick={onRetry}
            className="btn-secondary"
          >
            Try Again
          </button>
        )}
        <button 
          onClick={onNextMission}
          className="btn-primary"
        >
          Next Mission →
        </button>
      </div>
    </div>
  );
};