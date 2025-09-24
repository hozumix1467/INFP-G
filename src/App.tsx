import React, { useState } from 'react';
import Header from './components/Header';
import GoalDashboard from './components/GoalDashboard';
import MoodTracker from './components/MoodTracker';
import WeaknessCard from './components/WeaknessCard';
import ProgressView from './components/ProgressView';
import { infpWeaknesses } from './data/weaknesses';

function App() {
  const [currentTab, setCurrentTab] = useState('goals');

  const renderContent = () => {
    switch (currentTab) {
      case 'goals':
        return <GoalDashboard />;
      case 'mood':
        return <MoodTracker />;
      case 'weaknesses':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-full">
                <span className="text-white text-xl">💪</span>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">INFP の弱点克服ガイド</h2>
                <p className="text-gray-600">あなたの成長をサポートする実践的なアドバイス</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {infpWeaknesses.map((weakness) => (
                <WeaknessCard key={weakness.id} weakness={weakness} />
              ))}
            </div>
          </div>
        );
      case 'progress':
        return <ProgressView />;
      case 'profile':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">I</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">INFP の旅人</h2>
            <p className="text-gray-600 mb-6">理想を現実に変える成長の旅を続けています</p>
            <div className="bg-gradient-to-r from-purple-50 to-teal-50 rounded-lg p-4">
              <p className="text-gray-700 italic">
                「最も美しい人々は、挫折を知り、苦難を味わい、喪失を経験し、自分らしさを見つけ出した人々である。
                彼らは深さと慈悲、そして人間らしい魅力を持っている。」
              </p>
              <p className="text-sm text-gray-500 mt-2">- エリザベス・キューブラー＝ロス</p>
            </div>
          </div>
        );
      default:
        return <GoalDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;