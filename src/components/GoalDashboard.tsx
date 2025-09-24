import React, { useState } from 'react';
import { Plus, Target, Calendar as CalendarIcon, Clock, Flower } from 'lucide-react';
import { Goal } from '../types';
import Calendar from './Calendar';

const GoalDashboard: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [showNewGoalForm, setShowNewGoalForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'personal' as Goal['category'],
    priority: 'medium' as Goal['priority'],
    deadline: ''
  });

  const categoryEmojis = {
    personal: '🌱',
    creative: '🎨',
    relationships: '💝',
    career: '🚀',
    health: '🌿'
  };

  const categoryLabels = {
    personal: '個人的成長',
    creative: 'クリエイティブ',
    relationships: '人間関係',
    career: 'キャリア',
    health: '健康・ウェルビーイング'
  };

  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-red-100 text-red-800 border-red-200'
  };

  const priorityLabels = {
    low: 'ゆっくりと',
    medium: 'ほどほどに',
    high: '集中して'
  };

  const handleCreateGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal: Goal = {
      id: Date.now().toString(),
      ...newGoal,
      isCompleted: false,
      milestones: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setGoals([...goals, goal]);
    setNewGoal({
      title: '',
      description: '',
      category: 'personal',
      priority: 'medium',
      deadline: ''
    });
    setShowNewGoalForm(false);
  };

  const getProgressPercentage = (goal: Goal) => {
    if (goal.milestones.length === 0) return 0;
    const completed = goal.milestones.filter(m => m.isCompleted).length;
    return Math.round((completed / goal.milestones.length) * 100);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Left Sidebar - Calendar */}
      <div className="lg:col-span-1">
        <Calendar 
          onDateSelect={setSelectedDate}
          selectedDate={selectedDate}
        />
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-purple-500 to-teal-500 p-2 rounded-full">
              <Target className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">目標ダッシュボード</h2>
              <p className="text-gray-600">あなたの夢を小さなステップに分解しましょう</p>
            </div>
          </div>
          <button
            onClick={() => setShowNewGoalForm(true)}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-teal-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-teal-600 transition-all duration-200"
          >
            <Plus className="h-4 w-4" />
            <span>新しい目標</span>
          </button>
        </div>

      {/* New Goal Form */}
      {showNewGoalForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">新しい目標を作成</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">目標のタイトル</label>
              <input
                type="text"
                value={newGoal.title}
                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                placeholder="例: 新しいスキルを身につける"
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">詳しい説明</label>
              <textarea
                value={newGoal.description}
                onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                placeholder="この目標がなぜあなたにとって大切なのか、どのように達成したいかを書いてください..."
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">カテゴリ</label>
                <select
                  value={newGoal.category}
                  onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value as Goal['category'] })}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {Object.entries(categoryLabels).map(([value, label]) => (
                    <option key={value} value={value}>{categoryEmojis[value as keyof typeof categoryEmojis]} {label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">取り組み方</label>
                <select
                  value={newGoal.priority}
                  onChange={(e) => setNewGoal({ ...newGoal, priority: e.target.value as Goal['priority'] })}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {Object.entries(priorityLabels).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">目標期限</label>
                <input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleCreateGoal}
                className="flex-1 bg-gradient-to-r from-purple-500 to-teal-500 text-white py-3 px-4 rounded-lg font-medium hover:from-purple-600 hover:to-teal-600 transition-all duration-200"
              >
                目標を作成
              </button>
              <button
                onClick={() => setShowNewGoalForm(false)}
                className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Goals List */}
      {goals.length === 0 ? (
        <div className="text-center py-12 bg-gradient-to-br from-purple-50 to-teal-50 rounded-xl">
          <Flower className="h-16 w-16 text-purple-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-700 mb-2">まだ目標がありません</h3>
          <p className="text-gray-500 mb-4">新しい目標を作成して、成長の旅を始めましょう</p>
          <button
            onClick={() => setShowNewGoalForm(true)}
            className="bg-gradient-to-r from-purple-500 to-teal-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-teal-600 transition-all duration-200"
          >
            最初の目標を作成
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goals.map((goal) => {
            const progress = getProgressPercentage(goal);
            return (
              <div key={goal.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{categoryEmojis[goal.category]}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{goal.title}</h3>
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full border ${priorityColors[goal.priority]}`}>
                        {priorityLabels[goal.priority]}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{goal.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">進捗</span>
                    <span className="font-medium text-purple-600">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-teal-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  
                  {goal.deadline && (
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <CalendarIcon className="h-4 w-4" />
                      <span>目標期限: {new Date(goal.deadline).toLocaleDateString('ja-JP')}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      </div>
    </div>
  );
};

export default GoalDashboard;