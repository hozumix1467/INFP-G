import React from 'react';
import { Calendar, TrendingUp, Award, Sparkles } from 'lucide-react';

const ProgressView: React.FC = () => {
  // Mock data for demonstration
  const weeklyProgress = [
    { day: '月', mood: 7, energy: 6, motivation: 8, completed: 3 },
    { day: '火', mood: 6, energy: 7, motivation: 6, completed: 2 },
    { day: '水', mood: 8, energy: 8, motivation: 9, completed: 4 },
    { day: '木', mood: 5, energy: 5, motivation: 5, completed: 1 },
    { day: '金', mood: 9, energy: 8, motivation: 8, completed: 5 },
    { day: '土', mood: 8, energy: 7, motivation: 7, completed: 3 },
    { day: '日', mood: 7, energy: 6, motivation: 6, completed: 2 }
  ];

  const achievements = [
    { title: '3日連続記録', description: '気分トラッキングを3日続けました', earned: true, icon: '🏆' },
    { title: '最初の目標達成', description: '目標のマイルストーンを達成しました', earned: true, icon: '🎯' },
    { title: '成長の実感', description: '週間振り返りを完了しました', earned: true, icon: '🌱' },
    { title: '習慣の形成', description: '7日間連続でアプリを使用中', earned: false, icon: '⭐' },
    { title: '弱点克服', description: '弱点改善エクササイズを実践', earned: false, icon: '💪' }
  ];

  const getMaxValue = () => {
    const allValues = weeklyProgress.flatMap(day => [day.mood, day.energy, day.motivation]);
    return Math.max(...allValues);
  };

  const maxValue = getMaxValue();

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="bg-gradient-to-r from-green-500 to-teal-500 p-2 rounded-full">
          <TrendingUp className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">成長記録</h2>
          <p className="text-gray-600">あなたの進歩を振り返りましょう</p>
        </div>
      </div>

      {/* Weekly Mood Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Calendar className="h-5 w-5 text-blue-500" />
          <h3 className="text-lg font-semibold text-gray-900">週間トレンド</h3>
        </div>
        
        <div className="space-y-6">
          {/* Chart */}
          <div className="relative h-64">
            <div className="absolute inset-0 flex items-end justify-between space-x-2">
              {weeklyProgress.map((day, index) => (
                <div key={day.day} className="flex-1 space-y-2">
                  <div className="flex flex-col items-center space-y-1">
                    {/* Bars */}
                    <div className="relative w-full flex justify-center space-x-1">
                      {/* Mood bar */}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-2 bg-purple-400 rounded-t transition-all duration-500"
                          style={{ height: `${(day.mood / maxValue) * 120}px` }}
                        ></div>
                        <span className="text-xs text-purple-600 font-medium mt-1">{day.mood}</span>
                      </div>
                      {/* Energy bar */}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-2 bg-green-400 rounded-t transition-all duration-500"
                          style={{ height: `${(day.energy / maxValue) * 120}px` }}
                        ></div>
                        <span className="text-xs text-green-600 font-medium mt-1">{day.energy}</span>
                      </div>
                      {/* Motivation bar */}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-2 bg-yellow-400 rounded-t transition-all duration-500"
                          style={{ height: `${(day.motivation / maxValue) * 120}px` }}
                        ></div>
                        <span className="text-xs text-yellow-600 font-medium mt-1">{day.motivation}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="text-sm font-medium text-gray-700">{day.day}</span>
                    <div className="text-xs text-gray-500">{day.completed}件完了</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex justify-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-400 rounded"></div>
              <span className="text-sm text-gray-600">気分</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded"></div>
              <span className="text-sm text-gray-600">エネルギー</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded"></div>
              <span className="text-sm text-gray-600">モチベーション</span>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Award className="h-5 w-5 text-yellow-500" />
          <h3 className="text-lg font-semibold text-gray-900">達成バッジ</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                achievement.earned
                  ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 shadow-sm'
                  : 'bg-gray-50 border-gray-200 opacity-60'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className={`text-2xl ${achievement.earned ? '' : 'grayscale'}`}>
                  {achievement.icon}
                </span>
                <div className="flex-1">
                  <h4 className={`font-medium ${achievement.earned ? 'text-gray-900' : 'text-gray-500'}`}>
                    {achievement.title}
                  </h4>
                  <p className={`text-sm ${achievement.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                    {achievement.description}
                  </p>
                </div>
                {achievement.earned && (
                  <Sparkles className="h-4 w-4 text-yellow-500" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-r from-purple-50 to-teal-50 rounded-xl p-6 border border-purple-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">今週の気づき ✨</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
            <p className="text-gray-700">水曜日は最も調子が良い日でした。何か特別なことがありましたか？</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-teal-500 rounded-full mt-2"></div>
            <p className="text-gray-700">木曜日は少し落ち込み気味でしたが、金曜日には回復していますね。</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <p className="text-gray-700">今週は平均して20件のタスクを完了しました。素晴らしい成果です！</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressView;