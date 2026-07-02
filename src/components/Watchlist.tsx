import { TrendingUp } from 'lucide-react';

interface WatchlistItem {
  id: number;
  name: string;
  symbol: string;
  price: string;
  icon: string;
  isUp: boolean;
}

const watchlistItems: WatchlistItem[] = [
  { id: 1, name: '比特币', symbol: 'BTC', price: '$98,420', icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=026', isUp: true },
  { id: 2, name: '以太坊', symbol: 'ETH', price: '$3,450', icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png?v=026', isUp: false },
  { id: 3, name: 'Solana', symbol: 'SOL', price: '$240.12', icon: 'https://cryptologos.cc/logos/solana-sol-logo.png?v=026', isUp: true },
  { id: 4, name: '特斯拉', symbol: 'TSLA', price: '$342.00', icon: 'tsla', isUp: true },
];

export const Watchlist = () => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-dark-border">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800 dark:text-white">我的关注列表</h2>
        <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-200 text-xs font-bold rounded-xl shadow-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition">
          + 添加资产
        </button>
      </div>
      <div className="flex flex-wrap gap-4 sm:gap-8">
        {watchlistItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-2xl border border-transparent hover:border-primary-500 transition cursor-pointer w-full sm:w-auto"
          >
            <div className="relative">
              {item.icon === 'tsla' ? (
                <div className="w-10 h-10 bg-red-600 text-white font-bold text-[8px] rounded-full flex items-center justify-center">
                  TSLA
                </div>
              ) : (
                <img src={item.icon} className="w-10 h-10 rounded-full" />
              )}
              {item.isUp && (
                <div className="absolute -bottom-1 -right-1 bg-white dark:bg-dark-card rounded-full p-0.5">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800 dark:text-white">{item.name}</p>
              <p className="text-[10px] text-gray-400 font-mono">{item.price}</p>
            </div>
            <div className="h-8 w-16 ml-2">
              <svg
                className={`w-full h-full ${item.isUp ? 'text-green-500' : 'text-red-500'}`}
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
              >
                {item.isUp ? (
                  <path d="M0 20 L5 15 L10 18 L15 10 L20 12 L25 5" />
                ) : (
                  <path d="M0 5 L5 10 L10 8 L15 15 L20 12 L25 20" />
                )}
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
