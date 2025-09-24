import React, { useState } from 'react';
import { Smile, Meh, Frown, Battery, Zap, FileText } from 'lucide-react';

const MoodTracker: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [energy, setEnergy] = useState(5);
  const [motivation, setMotivation] = useState(5);
  const [notes, setNotes] = useState('');

  const moods = [
    { value: 'very-low', icon: '😰', label: 'とても落ち込んでいる', color: 'text-red-500' },
    { value: 'low', icon: '😔', label: '少し落ち込んでいる', color: 'text-orange-500' },
    { value: 'neutral', icon: '😐', label: '普通', color: 'text-yellow-500' },
    { value: 'good', icon: '😊', label: '良い', color: 'text-green-500' },
    { value: 'excellent', icon: '😍', label: 'とても良い', color: 'text-purple-500' }
  ];

  const handleSave = () => {
    const moodEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      mood: selectedMood,
      energy,
      motivation,
      notes
    };
    console.log('Mood entry saved:', moodEntry);
    // TODO: Save to state/database
    alert('今日の気分を記録しました！');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-gradient-to-r from-purple-500 to-teal-500 p-2 rounded-full">
          <Smile className="h-5 w-5 text-white" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">今日の気分チェック</h2>
      </div>

      <div className="space-y-6">
        {/* Mood Selection */}
        <div>
          <h3 className="font-medium text-gray-700 mb-3">今の気分は？</h3>
          <div className="grid grid-cols-5 gap-3">
            {moods.map((mood) => (
              <button
                key={mood.value}
                onClick={() => setSelectedMood(mood.value)}
                className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                  selectedMood === mood.value
                    ? 'border-purple-300 bg-purple-50 scale-105'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="text-2xl mb-1">{mood.icon}</div>
                <div className="text-xs text-gray-600 font-medium">{mood.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Energy Level */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Battery className="h-4 w-4 text-green-500" />
            <h3 className="font-medium text-gray-700">エネルギーレベル</h3>
            <span className="text-sm text-purple-600 font-semibold">{energy}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={energy}
            onChange={(e) => setEnergy(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>疲れている</span>
            <span>元気いっぱい</span>
          </div>
        </div>

        {/* Motivation Level */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Zap className="h-4 w-4 text-yellow-500" />
            <h3 className="font-medium text-gray-700">モチベーション</h3>
            <span className="text-sm text-purple-600 font-semibold">{motivation}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={motivation}
            onChange={(e) => setMotivation(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>やる気ゼロ</span>
            <span>超やる気</span>
          </div>
        </div>

        {/* Notes */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <FileText className="h-4 w-4 text-blue-500" />
            <h3 className="font-medium text-gray-700">今日の気持ちメモ</h3>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="今日感じたことや気づいたことを自由に書いてみてください..."
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            rows={3}
          />
        </div>

        <button
          onClick={handleSave}
          disabled={!selectedMood}
          className="w-full bg-gradient-to-r from-purple-500 to-teal-500 text-white py-3 px-4 rounded-lg font-medium hover:from-purple-600 hover:to-teal-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          今日の記録を保存
        </button>
      </div>
    </div>
  );
};

export default MoodTracker;