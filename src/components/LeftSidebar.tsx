import { LayoutDashboard, Wallet, BarChart3, Repeat, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LeftSidebarProps {
  isDark: boolean;
  onToggleDarkMode: () => void;
  activeNav: string;
  onNavClick: (nav: string) => void;
}

export const LeftSidebar = ({ isDark, onToggleDarkMode, activeNav, onNavClick }: LeftSidebarProps) => {
  const navItems = [
    { icon: LayoutDashboard, label: '概览', path: '/', key: 'dashboard' },
    { icon: BarChart3, label: '市场', path: '/market', key: 'market' },
    { icon: Repeat, label: '交易', path: '/trade', key: 'trade' },
    { icon: Wallet, label: '钱包', path: '/wallet', key: 'wallet' },
  ];

  return (
    <aside className="w-20 flex flex-col items-center py-8 border-r border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card z-20 flex-shrink-0 hidden sm:flex">
      {/* Logo */}
      <div className="mb-10 p-3 rounded-xl bg-primary-500 text-white shadow-lg shadow-primary-500/30 cursor-pointer hover:rotate-12 transition">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      </div>

      {/* Nav Icons */}
      <div className="flex flex-col gap-8 w-full items-center">
        {navItems.map((item, index) => {
          const isActive = activeNav === item.key;
          return (
            <Link
              key={index}
              to={item.path}
              onClick={() => onNavClick(item.key)}
              className={`p-2 relative group ${isActive ? 'text-primary-500' : 'text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition'}`}
            >
              <item.icon className="w-6 h-6" />
              {isActive && (
                <div className="absolute right-0 top-0 w-1.5 h-1.5 bg-primary-500 rounded-full" />
              )}
              <span className="absolute left-14 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-50 pointer-events-none">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="mt-auto flex flex-col gap-6 items-center">
        <button
          onClick={onToggleDarkMode}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-yellow-300 hover:scale-110 transition"
        >
          <Sun className={`w-5 h-5 ${isDark ? 'block' : 'hidden'}`} />
          <Moon className={`w-5 h-5 ${isDark ? 'hidden' : 'block'}`} />
        </button>
      </div>
    </aside>
  );
};
