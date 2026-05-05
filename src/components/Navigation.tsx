import { motion } from 'motion/react';
import { Home, Lightbulb, History, Settings, TrendingUp, BookOpen } from 'lucide-react';

export type View = 'home' | 'insights' | 'history' | 'invest' | 'learn' | 'settings';

interface NavigationProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function Navigation({ currentView, onViewChange }: NavigationProps) {
  const menuItems = [
    { id: 'home' as View, icon: Home, labelEn: 'Home', labelBn: 'হোম' },
    { id: 'insights' as View, icon: Lightbulb, labelEn: 'Insights', labelBn: 'পরামর্শ' },
    { id: 'invest' as View, icon: TrendingUp, labelEn: 'Invest', labelBn: 'বিনিয়োগ' },
    { id: 'learn' as View, icon: BookOpen, labelEn: 'Learn', labelBn: 'শিখুন' },
    { id: 'history' as View, icon: History, labelEn: 'History', labelBn: 'ইতিহাস' },
    { id: 'settings' as View, icon: Settings, labelEn: 'Setup', labelBn: 'সেটআপ' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-2 pb-6 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className="flex flex-col items-center gap-0.5 relative group"
            >
              <div className={`
                w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300
                ${isActive ? 'bg-emerald-600 text-white' : 'bg-transparent text-gray-400 group-hover:bg-gray-50'}
              `}>
                <Icon className={`w-[18px] h-[18px] ${isActive ? 'fill-current' : ''}`} />
              </div>
              <span className={`text-[9px] font-bold uppercase tracking-tighter ${isActive ? 'text-emerald-700' : 'text-gray-400'}`}>
                {item.labelEn}
              </span>
              {isActive && (
                <motion.div 
                  layoutId="nav-indicator"
                  className="absolute -top-3 w-1 h-1 bg-emerald-600 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
