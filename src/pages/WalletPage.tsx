import { Plus, ArrowUpRight, ArrowDownLeft, Wallet, CreditCard, Banknote, Coins } from 'lucide-react';

interface Transaction {
  id: number;
  type: 'deposit' | 'withdraw';
  amount: string;
  method: string;
  date: string;
  status: string;
}

const transactions: Transaction[] = [
  { id: 1, type: 'deposit', amount: '$10,000', method: '银行转账', date: '2024-01-15', status: '已完成' },
  { id: 2, type: 'withdraw', amount: '$2,000', method: '支付宝', date: '2024-01-12', status: '已完成' },
  { id: 3, type: 'deposit', amount: '$5,000', method: '银行卡', date: '2024-01-10', status: '已完成' },
  { id: 4, type: 'withdraw', amount: '$1,500', method: '微信支付', date: '2024-01-08', status: '已完成' },
];

export const WalletPage = () => {
  const balance = 42593.00;
  const lockedBalance = 8500.00;
  const availableBalance = balance - lockedBalance;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-8 pb-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 pt-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">钱包</h1>
          <p className="text-sm text-gray-400 mt-1">管理您的资金账户</p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition flex items-center gap-2">
            <ArrowUpRight className="w-4 h-4" />
            提现
          </button>
          <button className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-medium shadow-lg shadow-primary-500/30 transition text-sm flex items-center gap-2">
            <Plus className="w-4 h-4" />
            存入资金
          </button>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-6 rounded-3xl text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
            <span className="text-white/80 text-sm">总余额</span>
          </div>
          <h2 className="text-3xl font-bold mb-1">${balance.toLocaleString()}</h2>
          <p className="text-white/70 text-sm">包含锁定资金</p>
        </div>

        <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-gray-100 dark:border-dark-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <Coins className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 text-sm">可用余额</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-1">${availableBalance.toLocaleString()}</h2>
          <p className="text-gray-400 text-sm">可随时提现</p>
        </div>

        <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-gray-100 dark:border-dark-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 text-sm">锁定余额</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-1">${lockedBalance.toLocaleString()}</h2>
          <p className="text-gray-400 text-sm">在进行中的交易</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-gray-100 dark:border-dark-border mb-8">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">快捷操作</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-primary-50 dark:hover:bg-primary-500/10 transition">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <ArrowDownLeft className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">存入</span>
          </button>
          <button className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-red-50 dark:hover:bg-red-500/10 transition">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6 text-red-600" />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">提现</span>
          </button>
          <button className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
              <Banknote className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">兑换</span>
          </button>
          <button className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-purple-50 dark:hover:bg-purple-500/10 transition">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">充值卡</span>
          </button>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-gray-100 dark:border-dark-border">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">交易记录</h3>
          <button className="text-sm text-primary-500 hover:underline">查看全部</button>
        </div>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800/50 last:border-0"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transaction.type === 'deposit' 
                    ? 'bg-green-100 dark:bg-green-900/30' 
                    : 'bg-red-100 dark:bg-red-900/30'
                }`}>
                  {transaction.type === 'deposit' ? (
                    <ArrowDownLeft className="w-5 h-5 text-green-600" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">
                    {transaction.type === 'deposit' ? '存入资金' : '提现'}
                  </p>
                  <p className="text-sm text-gray-400">{transaction.method} · {transaction.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${transaction.type === 'deposit' ? 'text-green-500' : 'text-red-500'}`}>
                  {transaction.type === 'deposit' ? '+' : '-'}{transaction.amount}
                </p>
                <p className="text-xs text-gray-400">{transaction.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
