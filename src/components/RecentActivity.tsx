import { ArrowUpRight, ArrowDownRight, ArrowUpLeft, Repeat } from 'lucide-react';

interface ActivityItem {
  id: number;
  type: 'buy' | 'deposit' | 'sell' | 'swap';
  label: string;
  time: string;
  amount: string;
  value: string;
  isPositive: boolean;
}

const activities: ActivityItem[] = [
  { id: 1, type: 'buy', label: '购买比特币', time: '上午10:42', amount: '0.05 BTC', value: '-$4,920.00', isPositive: false },
  { id: 2, type: 'deposit', label: '存入美元', time: '昨天', amount: '$10,000', value: '成功', isPositive: true },
  { id: 3, type: 'sell', label: '卖出ETH', time: '11月20日', amount: '2.5 ETH', value: '+$8,125.00', isPositive: true },
  { id: 4, type: 'swap', label: '兑换SOL', time: '11月18日', amount: '100 SOL', value: '兑换为USDC', isPositive: false },
];

const iconMap = {
  buy: ArrowUpRight,
  deposit: ArrowDownRight,
  sell: ArrowUpLeft,
  swap: Repeat,
};

const colorMap = {
  buy: 'bg-green-100 dark:bg-green-900/30 text-green-600',
  deposit: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600',
  sell: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600',
  swap: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600',
};

export const RecentActivity = () => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-dark-border flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800 dark:text-white">最近活动</h2>
        <a href="#" className="text-xs font-bold text-primary-500 uppercase hover:underline">
          历史记录
        </a>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        <div className="space-y-1">
          {activities.map((activity) => {
            const Icon = iconMap[activity.type];
            return (
              <div
                key={activity.id}
                className="flex items-center justify-between py-3 border-b border-gray-50 dark:border-gray-800/50 group hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg px-2 transition cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${colorMap[activity.type]} flex items-center justify-center`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{activity.label}</p>
                    <p className="text-[10px] text-gray-400">{activity.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800 dark:text-white">{activity.amount}</p>
                  <span className={`text-[10px] ${activity.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                    {activity.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
