import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Lightbulb, Target } from 'lucide-react';
import { INFPWeakness } from '../types';

interface WeaknessCardProps {
  weakness: INFPWeakness;
}

const categoryColors = {
  procrastination: 'bg-red-50 border-red-200 text-red-800',
  perfectionism: 'bg-blue-50 border-blue-200 text-blue-800',
  structure: 'bg-green-50 border-green-200 text-green-800',
  motivation: 'bg-purple-50 border-purple-200 text-purple-800',
  boundaries: 'bg-yellow-50 border-yellow-200 text-yellow-800'
};

const categoryIcons = {
  procrastination: '⏰',
  perfectionism: '✨',
  structure: '🗂️',
  motivation: '🔥',
  boundaries: '🛡️'
};

const WeaknessCard: React.FC<WeaknessCardProps> = ({ weakness }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-3">
              <span className="text-2xl">{categoryIcons[weakness.category]}</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{weakness.title}</h3>
                <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${categoryColors[weakness.category]}`}>
                  {weakness.category === 'procrastination' && '先延ばし'}
                  {weakness.category === 'perfectionism' && '完璧主義'}
                  {weakness.category === 'structure' && '構造化'}
                  {weakness.category === 'motivation' && 'モチベーション'}
                  {weakness.category === 'boundaries' && '境界線'}
                </span>
              </div>
            </div>
            <p className="text-gray-600 mb-4">{weakness.description}</p>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="ml-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors"
          >
            {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </button>
        </div>

        {isExpanded && (
          <div className="mt-6 space-y-6 border-t border-gray-100 pt-6">
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Lightbulb className="h-5 w-5 text-yellow-500" />
                <h4 className="font-medium text-gray-900">改善のヒント</h4>
              </div>
              <ul className="space-y-2">
                {weakness.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-purple-500 font-bold text-sm mt-1">•</span>
                    <span className="text-gray-700 text-sm leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Target className="h-5 w-5 text-green-500" />
                <h4 className="font-medium text-gray-900">実践エクササイズ</h4>
              </div>
              <ul className="space-y-2">
                {weakness.exercises.map((exercise, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-teal-500 font-bold text-sm mt-1">✓</span>
                    <span className="text-gray-700 text-sm leading-relaxed">{exercise}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeaknessCard;