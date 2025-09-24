import React, { useState } from 'react';
import { Heart, Sprout, Menu, X, Target, BookOpen, TrendingUp, User, Settings, LogOut } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { id: 'goals', label: '目標', icon: Target },
    { id: 'mood', label: '気分', icon: Heart },
    { id: 'weaknesses', label: '弱点克服', icon: BookOpen },
    { id: 'progress', label: '成長記録', icon: TrendingUp },
    { id: 'profile', label: 'プロフィール', icon: User },
    { id: 'settings', label: '設定', icon: Settings },
    { id: 'logout', label: 'ログアウト', icon: LogOut }
  ];

  const handleMenuClick = (itemId: string) => {
    console.log(`メニュー項目がクリックされました: ${itemId}`);
    setIsMenuOpen(false);
  };

  return (
    <header className="text-white shadow-lg" style={{ backgroundColor: '#33a474' }}>
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
              <Sprout className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">INFP Growth</h1>
              <p className="text-purple-100 text-sm">あなたの理想を現実に変える旅</p>
            </div>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
            <Heart className="h-5 w-5 text-pink-200" />
            <span className="text-sm font-medium">今日も頑張ろう</span>
          </div>

          {/* Hamburger menu button - visible on all screen sizes */}
          <button
            onClick={toggleMenu}
            className="p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
            aria-label="メニューを開く"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>

        {/* Hamburger Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
              <div className="flex flex-col h-full">
                {/* Menu Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-800">メニュー</h2>
                    <button
                      onClick={() => setIsMenuOpen(false)}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <X className="h-5 w-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="flex-1 overflow-y-auto">
                  <nav className="p-4 space-y-2">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleMenuClick(item.id)}
                          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left hover:bg-gray-100 transition-colors group"
                        >
                          <Icon className="h-5 w-5 text-gray-600 group-hover:text-gray-800" />
                          <span className="text-gray-700 font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Menu Footer */}
                <div className="p-6 border-t border-gray-200 bg-gray-50">
                  <div className="flex items-center space-x-2 bg-white/10 px-4 py-3 rounded-lg backdrop-blur-sm">
                    <Heart className="h-5 w-5 text-pink-200" />
                    <span className="text-sm font-medium text-gray-600">今日も頑張ろう</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Menu Overlay */}
        {isMenuOpen && (
          <div className="hidden md:block fixed inset-0 z-50">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/30 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <div className="fixed top-0 right-0 h-full w-96 bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
              <div className="flex flex-col h-full">
                {/* Menu Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-800">メニュー</h2>
                    <button
                      onClick={() => setIsMenuOpen(false)}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <X className="h-5 w-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="flex-1 overflow-y-auto">
                  <nav className="p-4 space-y-2">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleMenuClick(item.id)}
                          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left hover:bg-gray-100 transition-colors group"
                        >
                          <Icon className="h-5 w-5 text-gray-600 group-hover:text-gray-800" />
                          <span className="text-gray-700 font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Menu Footer */}
                <div className="p-6 border-t border-gray-200 bg-gray-50">
                  <div className="flex items-center space-x-2 bg-white/10 px-4 py-3 rounded-lg backdrop-blur-sm">
                    <Heart className="h-5 w-5 text-pink-200" />
                    <span className="text-sm font-medium text-gray-600">今日も頑張ろう</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;