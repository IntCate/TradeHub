import { Eye } from 'lucide-react';

interface MarketCardsProps {
  btcPrice: string;
  btcDirection: 'up' | 'down';
  ethPrice: string;
  ethDirection: 'up' | 'down';
}

export const MarketCards = ({ btcPrice, btcDirection, ethPrice, ethDirection }: MarketCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      {/* Card 1: Total Balance */}
      <div className="bg-white dark:bg-dark-card p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-dark-border group cursor-pointer">
        <div className="flex flex-col h-full justify-between">
          <div className="mb-4 text-gray-400 flex justify-between">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <Eye className="w-4 h-4 opacity-0 group-hover:opacity-100 transition" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">总余额</p>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white flex items-end gap-2">
              $42,593.00
              <span className="text-xs text-green-500 mb-1">+2.4%</span>
            </h3>
          </div>
        </div>
      </div>

      {/* Card 2 (BTC - Highlighted) */}
      <div className="bg-gradient-to-br from-gray-900 to-black dark:from-primary-600 dark:to-primary-800 p-5 rounded-3xl shadow-lg shadow-gray-500/20 dark:shadow-primary-500/20 text-white transform scale-105 origin-center relative z-10 overflow-hidden">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl" />
        <div className="flex flex-col h-full justify-between relative">
          <div className="mb-4 flex justify-between items-start">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="font-bold text-lg">₿</span>
            </div>
            <span className={`text-lg font-bold transition-colors duration-300 ${btcDirection === 'up' ? 'flash-up' : 'flash-down'}`}>
              {btcPrice}
            </span>
          </div>
          <div>
            <p className="text-sm opacity-80">比特币</p>
            <div className="flex justify-between items-end">
              <h3 className="text-xl font-bold">BTC/USD</h3>
              <span className="text-sm text-green-300 bg-green-500/20 px-2 py-0.5 rounded">+5.2%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card 3 (ETH) */}
      <div className="bg-white dark:bg-dark-card p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-dark-border">
        <div className="flex flex-col h-full justify-between">
          <div className="mb-4 flex justify-between items-start">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6" viewBox="0 0 32 32" fill="currentColor">
                <path d="M16 32C7.163 32 0 24.837 0 16S7.163 0 16 0s16 7.163 16 16-7.163 16-16 16zm7.994-15.781L16.498 4 9 16.22l7.498 4.353 7.496-4.354zM24 17.616l-7.502 4.351L9 17.617l7.498 10.378L24 17.616z" />
              </svg>
            </div>
            <span className={`text-gray-800 dark:text-white font-bold transition-colors duration-300 ${ethDirection === 'up' ? 'flash-up' : 'flash-down'}`}>
              {ethPrice}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">以太坊</p>
            <div className="flex justify-between items-end">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">ETH</h3>
              <span className="text-sm text-red-500">-1.2%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card 4 (NVIDIA Stock) */}
      <div className="bg-white dark:bg-dark-card p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-dark-border">
        <div className="flex flex-col h-full justify-between">
          <div className="mb-4 flex justify-between items-start">
            <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-full flex items-center justify-center font-bold text-xs">
              NVDA
            </div>
            <span className="text-gray-800 dark:text-white font-bold">$142.50</span>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">英伟达公司</p>
            <div className="flex justify-between items-end">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">股票</h3>
              <span className="text-sm text-green-500">+0.8%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card 5 (Sentiment) */}
      <div className="bg-white dark:bg-dark-card p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-dark-border relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 dark:opacity-5 pointer-events-none">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 50">
            <path d="M0 50 L20 30 L40 40 L60 10 L80 20 L100 0 V50 Z" fill="currentColor" />
          </svg>
        </div>
        <div className="flex flex-col h-full justify-between relative z-10">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-gray-400 uppercase">
              市场<br />情绪
            </span>
            <div className="flex gap-1">
              <div className="w-1.5 h-3 bg-green-500 rounded-sm" />
              <div className="w-1.5 h-3 bg-green-500 rounded-sm" />
              <div className="w-1.5 h-3 bg-green-500/30 rounded-sm" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">恐慌与贪婪指数</p>
            <h3 className="text-2xl font-bold text-green-500">
              贪婪 <span className="text-sm text-gray-400">(72)</span>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};
