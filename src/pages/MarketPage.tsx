import { useState } from 'react';
import { TrendingUp, TrendingDown, Star, Search, Filter } from 'lucide-react';

interface MarketItem {
  id: number;
  symbol: string;
  name: string;
  price: string;
  change: string;
  changePercent: string;
  volume24h: string;
  marketCap: string;
  isUp: boolean;
}

const marketData: MarketItem[] = [
  { id: 1, symbol: 'BTC', name: '比特币', price: '$98,420.00', change: '+5.2%', changePercent: '+5.2', volume24h: '$24.5B', marketCap: '$1.92T', isUp: true },
  { id: 2, symbol: 'ETH', name: '以太坊', price: '$3,450.00', change: '-1.2%', changePercent: '-1.2', volume24h: '$12.3B', marketCap: '$412B', isUp: false },
  { id: 3, symbol: 'SOL', name: 'Solana', price: '$240.12', change: '+3.8%', changePercent: '+3.8', volume24h: '$2.1B', marketCap: '$89B', isUp: true },
  { id: 4, symbol: 'XRP', name: '瑞波币', price: '$1.12', change: '+12.4%', changePercent: '+12.4', volume24h: '$1.8B', marketCap: '$52B', isUp: true },
  { id: 5, symbol: 'ADA', name: '卡尔达诺', price: '$0.85', change: '+8.2%', changePercent: '+8.2', volume24h: '$890M', marketCap: '$29B', isUp: true },
  { id: 6, symbol: 'BNB', name: '币安币', price: '$640.20', change: '-1.4%', changePercent: '-1.4', volume24h: '$980M', marketCap: '$105B', isUp: false },
  { id: 7, symbol: 'DOGE', name: '狗狗币', price: '$0.1234', change: '+2.1%', changePercent: '+2.1', volume24h: '$456M', marketCap: '$17B', isUp: true },
  { id: 8, symbol: 'AVAX', name: 'Avalanche', price: '$35.67', change: '-0.8%', changePercent: '-0.8', volume24h: '$567M', marketCap: '$14B', isUp: false },
];

export const MarketPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('marketCap');
  const [watchlist, setWatchlist] = useState<number[]>([1, 2]);

  const handleWatchlist = (id: number) => {
    setWatchlist(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const filteredData = marketData.filter(item => 
    item.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedData = [...filteredData].sort((a, b) => {
    switch (sortBy) {
      case 'marketCap':
        return parseFloat(b.marketCap.replace(/[^0-9.]/g, '')) - parseFloat(a.marketCap.replace(/[^0-9.]/g, ''));
      case 'volume':
        return parseFloat(b.volume24h.replace(/[^0-9.]/g, '')) - parseFloat(a.volume24h.replace(/[^0-9.]/g, ''));
      case 'change':
        return parseFloat(b.changePercent) - parseFloat(a.changePercent);
      default:
        return 0;
    }
  });

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-8 pb-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 pt-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">市场</h1>
          <p className="text-sm text-gray-400 mt-1">浏览和交易数字资产</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索代币..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="pl-10 pr-8 py-3 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition cursor-pointer appearance-none"
            >
              <option value="marketCap">市值排序</option>
              <option value="volume">24h成交量</option>
              <option value="change">涨跌幅</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-dark-card p-4 rounded-2xl border border-gray-100 dark:border-dark-border">
          <p className="text-sm text-gray-400 mb-1">总市值</p>
          <p className="text-xl font-bold text-gray-800 dark:text-white">$3.2T</p>
        </div>
        <div className="bg-white dark:bg-dark-card p-4 rounded-2xl border border-gray-100 dark:border-dark-border">
          <p className="text-sm text-gray-400 mb-1">24h交易量</p>
          <p className="text-xl font-bold text-gray-800 dark:text-white">$45.6B</p>
        </div>
        <div className="bg-white dark:bg-dark-card p-4 rounded-2xl border border-gray-100 dark:border-dark-border">
          <p className="text-sm text-gray-400 mb-1">活跃币种</p>
          <p className="text-xl font-bold text-gray-800 dark:text-white">8,921</p>
        </div>
        <div className="bg-white dark:bg-dark-card p-4 rounded-2xl border border-gray-100 dark:border-dark-border">
          <p className="text-sm text-gray-400 mb-1">市场情绪</p>
          <p className="text-xl font-bold text-green-500">贪婪 (72)</p>
        </div>
      </div>

      {/* Market Table */}
      <div className="bg-white dark:bg-dark-card rounded-3xl border border-gray-100 dark:border-dark-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-400 uppercase">排名</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-400 uppercase">代币</th>
                <th className="text-right py-4 px-6 text-xs font-semibold text-gray-400 uppercase">价格</th>
                <th className="text-right py-4 px-6 text-xs font-semibold text-gray-400 uppercase">24h涨跌</th>
                <th className="text-right py-4 px-6 text-xs font-semibold text-gray-400 uppercase">24h成交量</th>
                <th className="text-right py-4 px-6 text-xs font-semibold text-gray-400 uppercase">市值</th>
                <th className="text-center py-4 px-6 text-xs font-semibold text-gray-400 uppercase">操作</th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((item, index) => (
                <tr 
                  key={item.id} 
                  className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition cursor-pointer"
                >
                  <td className="py-4 px-6 text-sm text-gray-400">{index + 1}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-bold text-sm">
                        {item.symbol.substring(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-white">{item.symbol}</p>
                        <p className="text-xs text-gray-400">{item.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right font-semibold text-gray-800 dark:text-white">{item.price}</td>
                  <td className={`py-4 px-6 text-right font-semibold ${item.isUp ? 'text-green-500' : 'text-red-500'}`}>
                    <div className="flex items-center justify-end gap-1">
                      {item.isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {item.change}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right text-gray-600 dark:text-gray-400">{item.volume24h}</td>
                  <td className="py-4 px-6 text-right text-gray-600 dark:text-gray-400">{item.marketCap}</td>
                  <td className="py-4 px-6 text-center">
                    <button 
                      onClick={() => handleWatchlist(item.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
                        watchlist.includes(item.id) 
                          ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-yellow-600'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${watchlist.includes(item.id) ? 'fill-current' : ''}`} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Gainers & Losers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {/* Top Gainers */}
        <div className="bg-white dark:bg-dark-card rounded-3xl border border-gray-100 dark:border-dark-border p-6">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            涨幅榜
          </h3>
          <div className="space-y-4">
            {marketData.filter(item => item.isUp).slice(0, 5).map((item, index) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-xs font-bold text-green-600">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white">{item.symbol}</p>
                    <p className="text-xs text-gray-400">{item.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800 dark:text-white">{item.price}</p>
                  <p className="text-sm text-green-500">{item.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Losers */}
        <div className="bg-white dark:bg-dark-card rounded-3xl border border-gray-100 dark:border-dark-border p-6">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-red-500" />
            跌幅榜
          </h3>
          <div className="space-y-4">
            {marketData.filter(item => !item.isUp).slice(0, 5).map((item, index) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-xs font-bold text-red-600">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white">{item.symbol}</p>
                    <p className="text-xs text-gray-400">{item.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800 dark:text-white">{item.price}</p>
                  <p className="text-sm text-red-500">{item.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
