import { Plus } from 'lucide-react';

export const Header = () => {
  return (
    <header className="px-8 py-6 flex justify-between items-center shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            市场概览
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
              实时
            </span>
          </h1>
          <span className="text-xs text-gray-400">欢迎回来, 交易者Alex</span>
        </div>
      </div>
      <div className="flex gap-4">
        <button className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition">
          提现
        </button>
        <button className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-medium shadow-lg shadow-primary-500/30 transition text-sm flex items-center gap-2">
          <Plus className="w-4 h-4" />
          存入资金
        </button>
      </div>
    </header>
  );
};
