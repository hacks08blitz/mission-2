import React from 'react';
import { Scenario } from '../types/mission';

interface ScenarioCardProps {
  scenario: Scenario;
  selectedOption: 1 | 2 | null;
  showFeedback: boolean;
  onOptionSelect: (option: 1 | 2) => void;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({
  scenario,
  selectedOption,
  showFeedback,
  onOptionSelect
}) => {
  const getOptionClass = (optionNumber: 1 | 2) => {
    let baseClass = 'option-card';
    
    if (selectedOption === optionNumber) {
      baseClass += ' selected';
    }
    
    if (showFeedback) {
      if (optionNumber === scenario.correctAnswer) {
        baseClass += ' correct';
      } else if (selectedOption === optionNumber && optionNumber !== scenario.correctAnswer) {
        baseClass += ' incorrect';
      }
    }
    
    return baseClass;
  };

  return (
    <div className="card max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">
          Choose Your Savings Priority
        </h2>
        <p className="text-gray-300">
          Which option would be a better long-term financial decision?
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Option 1 */}
        <div 
          className={getOptionClass(1)}
          onClick={() => !showFeedback && onOptionSelect(1)}
        >
          <div className="text-center">
            <div className="text-6xl mb-4">{scenario.option1.icon}</div>
            <h3 className="text-xl font-semibold text-white mb-2">
              {scenario.option1.title}
            </h3>
            <p className="text-gray-300 mb-4">
              {scenario.option1.description}
            </p>
            <div className="text-yellow-400 font-bold text-lg">
              {scenario.option1.cost}
            </div>
          </div>
        </div>

        {/* Option 2 */}
        <div 
          className={getOptionClass(2)}
          onClick={() => !showFeedback && onOptionSelect(2)}
        >
          <div className="text-center">
            <div className="text-6xl mb-4">{scenario.option2.icon}</div>
            <h3 className="text-xl font-semibold text-white mb-2">
              {scenario.option2.title}
            </h3>
            <p className="text-gray-300 mb-4">
              {scenario.option2.description}
            </p>
            <div className="text-yellow-400 font-bold text-lg">
              {scenario.option2.cost}
            </div>
          </div>
        </div>
      </div>

      {showFeedback && (
        <div className="bg-navy-700 rounded-xl p-6 border border-navy-600">
          <div className="flex items-start space-x-4">
            <div className="text-2xl">
              {selectedOption === scenario.correctAnswer ? '✅' : '❌'}
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">
                {selectedOption === scenario.correctAnswer ? 'Correct!' : 'Not quite right'}
              </h4>
              <p className="text-gray-300">
                {scenario.explanation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};