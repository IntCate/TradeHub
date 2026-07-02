import { useState, useEffect, useRef } from 'react';
import { TrendingUp, TrendingDown, ArrowUpCircle, ArrowDownCircle, X } from 'lucide-react';
import { createChart, CandlestickSeries, HistogramSeries } from 'lightweight-charts';
import type { IChartApi, ISeriesApi, CandlestickData, Time, HistogramData } from 'lightweight-charts';

interface Order {
  id: number;
  type: 'limit' | 'market';
  side: 'buy' | 'sell';
  price: string;
  amount: string;
  total: string;
  status: 'open' | 'filled' | 'cancelled';
  time: string;
}

interface Position {
  id: number;
  symbol: string;
  side: 'long' | 'short';
  size: string;
  entryPrice: string;
  markPrice: string;
  pnl: string;
  pnlPercent: string;
  leverage: string;
}

const mockOrders: Order[] = [
  { id: 1, type: 'limit', side: 'buy', price: '$98,000', amount: '0.05 BTC', total: '$4,900', status: 'open', time: '10:30' },
  { id: 2, type: 'limit', side: 'sell', price: '$100,000', amount: '0.03 BTC', total: '$3,000', status: 'open', time: '10:25' },
  { id: 3, type: 'market', side: 'buy', price: '$97,500', amount: '0.1 BTC', total: '$9,750', status: 'filled', time: '09:45' },
];

const mockPositions: Position[] = [
  { id: 1, symbol: 'BTC/USDT', side: 'long', size: '0.5 BTC', entryPrice: '$96,000', markPrice: '$98,420', pnl: '+$1,210', pnlPercent: '+2.52%', leverage: '10x' },
];

interface KlineDataWithVolume extends CandlestickData<Time> {
  volume: number;
}

const generateMockKlineData = (): KlineDataWithVolume[] => {
  const data: KlineDataWithVolume[] = [];
  let basePrice = 98000;
  
  for (let i = 100; i >= 0; i--) {
    const volatility = (Math.random() - 0.5) * 400;
    const open = basePrice + (Math.random() - 0.5) * 200;
    const close = open + volatility;
    const high = Math.max(open, close) + Math.random() * 100;
    const low = Math.min(open, close) - Math.random() * 100;
    const volume = Math.random() * 50 + 10;
    
    const time = Math.floor((Date.now() - i * 3600000) / 1000) as Time;
    
    data.push({
      time,
      open,
      close,
      high,
      low,
      volume,
    });
    
    basePrice = close;
  }
  
  return data;
};

export const TradePage = () => {
  const [price, setPrice] = useState(98420);
  const [priceChange] = useState('+5.2%');
  const [isUp, setIsUp] = useState(true);
  const [orderType, setOrderType] = useState<'limit' | 'market' | 'stop'>('limit');
  const [orderSide, setOrderSide] = useState<'buy' | 'sell'>('buy');
  const [orderPrice, setOrderPrice] = useState('');
  const [orderAmount, setOrderAmount] = useState('');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('1H');
  const [showPeriodDropdown, setShowPeriodDropdown] = useState(false);
  const [stopLossPrice, setStopLossPrice] = useState('');
  const [takeProfitPrice, setTakeProfitPrice] = useState('');
  const chartRef = useRef<HTMLDivElement>(null);
  const chartApiRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);

  const periodOptions = ['1H', '4H', '1D', '1W', '1M'];

  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.48) * 100;
      const newPrice = price + change;
      setPrice(newPrice);
      setIsUp(change > 0);
    }, 2000);
    return () => clearInterval(interval);
  }, [price]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.period-dropdown-container')) {
        setShowPeriodDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = createChart(chartRef.current, {
      layout: {
        background: { color: '#ffffff' },
        textColor: '#333',
      },
      grid: {
        vertLines: { color: '#e0e0e0' },
        horzLines: { color: '#e0e0e0' },
      },
      crosshair: {
        mode: 1,
      },
      rightPriceScale: {
        borderColor: '#e0e0e0',
      },
      timeScale: {
        borderColor: '#e0e0e0',
        timeVisible: true,
        secondsVisible: false,
      },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderUpColor: '#26a69a',
      borderDownColor: '#ef5350',
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });

    const histoSeries = chart.addSeries(HistogramSeries, {
      color: '#26a69a',
      priceFormat: {
        type: 'volume',
      },
      priceScaleId: '',
    });

    const data = generateMockKlineData();
    candleSeries.setData(data);
    const volumeData: HistogramData<Time>[] = data.map(d => ({ time: d.time, value: d.volume || 0, color: d.close >= d.open ? '#26a69a80' : '#ef535080' }));
    histoSeries.setData(volumeData);

    chart.timeScale().fitContent();

    chartApiRef.current = chart;
    candlestickSeriesRef.current = candleSeries;
    volumeSeriesRef.current = histoSeries;

    const handleResize = () => {
      if (chartRef.current && chart) {
        chart.applyOptions({
          width: chartRef.current.clientWidth,
          height: chartRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  const orderTotal = orderPrice && orderAmount 
    ? (parseFloat(orderPrice.replace(/[^0-9.]/g, '')) * parseFloat(orderAmount)).toLocaleString()
    : '0.00';

  const handleSubmitOrder = () => {
    setShowOrderModal(true);
    setTimeout(() => setShowOrderModal(false), 2000);
  };

  const orderBookBids = [
    { price: 98415, amount: 2.345 },
    { price: 98410, amount: 1.876 },
    { price: 98405, amount: 3.210 },
    { price: 98400, amount: 1.567 },
    { price: 98395, amount: 2.890 },
  ];

  const orderBookAsks = [
    { price: 98425, amount: 1.234 },
    { price: 98430, amount: 2.678 },
    { price: 98435, amount: 1.901 },
    { price: 98440, amount: 3.456 },
    { price: 98445, amount: 2.123 },
  ];

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <select className="bg-gray-100 dark:bg-gray-800 text-lg font-bold text-gray-800 dark:text-white border-none outline-none cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              <option>BTC/USDT</option>
              <option>ETH/USDT</option>
              <option>SOL/USDT</option>
            </select>
            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 text-xs font-bold rounded">现货</span>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="text-right">
            <div className={`text-3xl font-bold ${isUp ? 'text-green-500' : 'text-red-500'} flex items-center gap-2`}>
              ${price.toLocaleString()}
              {isUp ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
            </div>
            <div className={`text-sm ${isUp ? 'text-green-500' : 'text-red-500'}`}>
              24h {priceChange}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Chart & Order Book */}
        <div className="flex-1 flex flex-col overflow-hidden p-6">
          {/* Chart Area */}
          <div className="flex-1 bg-white dark:bg-dark-card rounded-2xl border border-gray-100 dark:border-dark-border mb-6 p-6 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="relative z-10 period-dropdown-container">
                <button
                  onClick={() => setShowPeriodDropdown(!showPeriodDropdown)}
                  className="px-4 py-2 bg-primary-500 text-white text-xs font-medium rounded-lg flex items-center gap-2 hover:bg-primary-600 transition"
                >
                  {selectedPeriod}
                  <svg className={`w-4 h-4 transition-transform ${showPeriodDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showPeriodDropdown && (
                  <div className="absolute top-full left-0 mt-2 bg-white dark:bg-dark-card rounded-lg shadow-xl border border-gray-100 dark:border-dark-border py-2 z-50">
                    {periodOptions.map((period) => (
                      <button
                        key={period}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPeriod(period);
                          setShowPeriodDropdown(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition ${
                          selectedPeriod === period ? 'text-primary-500 bg-gray-50 dark:bg-gray-800/50' : 'text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {period}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition">
                  蜡烛图
                </button>
                <button className="px-3 py-1.5 text-xs font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                  深度图
                </button>
              </div>
            </div>
            {/* Lightweight Charts */}
            <div className="h-full min-h-[200px] max-h-[400px] w-full" ref={chartRef}></div>
          </div>

          {/* Order Book */}
          <div className="h-64 bg-white dark:bg-dark-card rounded-2xl border border-gray-100 dark:border-dark-border overflow-hidden">
            <div className="flex border-b border-gray-100 dark:border-dark-border">
              <div className="flex-1 px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">卖盘 (Ask)</div>
              <div className="flex-1 px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">买盘 (Bid)</div>
            </div>
            <div className="flex h-full">
              {/* Asks */}
              <div className="flex-1 overflow-y-auto">
                {orderBookAsks.map((ask, index) => (
                  <div key={`ask-${index}`} className="flex justify-between items-center px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <span className="text-sm text-red-500">{ask.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{ask.amount}</span>
                  </div>
                ))}
              </div>
              {/* Bids */}
              <div className="flex-1 overflow-y-auto">
                {orderBookBids.map((bid, index) => (
                  <div key={`bid-${index}`} className="flex justify-between items-center px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <span className="text-sm text-gray-600 dark:text-gray-400">{bid.amount}</span>
                    <span className="text-sm text-green-500">{bid.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Order Form & Positions */}
        <div className="w-96 border-l border-gray-100 dark:border-dark-border flex flex-col overflow-hidden">
          {/* Order Form */}
          <div className="bg-white dark:bg-dark-card p-6 border-b border-gray-100 dark:border-dark-border">
            <div className="flex mb-3">
              <button
                onClick={() => setOrderSide('buy')}
                className={`flex-1 py-2 rounded-tl-lg rounded-tr-none text-xs font-bold transition ${
                  orderSide === 'buy'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                }`}
              >
                买入
              </button>
              <button
                onClick={() => setOrderSide('sell')}
                className={`flex-1 py-2 rounded-tr-lg rounded-tl-none text-xs font-bold transition ${
                  orderSide === 'sell'
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                }`}
              >
                卖出
              </button>
            </div>

            <div className="flex gap-1.5 mb-3">
              <button
                onClick={() => setOrderType('limit')}
                className={`flex-1 py-1.5 text-[10px] font-medium rounded-md transition ${
                  orderType === 'limit'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`}
              >
                限价单
              </button>
              <button
                onClick={() => setOrderType('market')}
                className={`flex-1 py-1.5 text-[10px] font-medium rounded-md transition ${
                  orderType === 'market'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`}
              >
                市价单
              </button>
              <button
                onClick={() => setOrderType('stop')}
                className={`flex-1 py-1.5 text-[10px] font-medium rounded-md transition ${
                  orderType === 'stop'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                止盈止损
              </button>
            </div>

            {orderType === 'limit' && (
              <div className="mb-3">
                <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1.5">价格 (USDT)</label>
                <input
                  type="number"
                  value={orderPrice}
                  onChange={(e) => setOrderPrice(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-gray-800 dark:text-white text-sm"
                  placeholder="0.00"
                />
              </div>
            )}

            {orderType === 'stop' && (
              <>
                <div className="mb-3">
                  <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1.5">止盈价格 (USDT)</label>
                  <input
                    type="number"
                    value={takeProfitPrice}
                    onChange={(e) => setTakeProfitPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/50 text-gray-800 dark:text-white text-sm"
                    placeholder="0.00"
                  />
                </div>
                <div className="mb-3">
                  <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1.5">止损价格 (USDT)</label>
                  <input
                    type="number"
                    value={stopLossPrice}
                    onChange={(e) => setStopLossPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 text-gray-800 dark:text-white text-sm"
                    placeholder="0.00"
                  />
                </div>
              </>
            )}

            <div className="mb-3">
              <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1.5">数量 (BTC)</label>
              <input
                type="number"
                value={orderAmount}
                onChange={(e) => setOrderAmount(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-gray-800 dark:text-white text-sm"
                placeholder="0.00"
              />
              <div className="flex gap-1.5 mt-1.5">
                {['25%', '50%', '75%', '100%'].map((percent) => (
                  <button
                    key={percent}
                    className="flex-1 py-1 text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                  >
                    {percent}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500 dark:text-gray-400">订单总额</span>
                <span className="font-bold text-gray-800 dark:text-white">${orderTotal}</span>
              </div>
              <div className="flex justify-between text-xs mt-1.5">
                <span className="text-gray-500 dark:text-gray-400">可用余额</span>
                <span className="text-gray-600 dark:text-gray-400">42,593 USDT</span>
              </div>
            </div>

            <button
              onClick={handleSubmitOrder}
              className={`w-full py-3 rounded-lg font-bold text-white transition flex items-center justify-center gap-1.5 ${
                orderType === 'stop'
                  ? 'bg-primary-500 hover:bg-primary-600'
                  : orderSide === 'buy'
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              {orderType === 'stop' ? (
                <>
                  <ArrowUpCircle className="w-4 h-4" />
                  设置止盈止损
                </>
              ) : (
                <>
                  {orderSide === 'buy' ? <ArrowUpCircle className="w-4 h-4" /> : <ArrowDownCircle className="w-4 h-4" />}
                  {orderSide === 'buy' ? '买入 BTC' : '卖出 BTC'}
                </>
              )}
            </button>
          </div>

          {/* Positions */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-3 border-b border-gray-100 dark:border-dark-border">
              <h3 className="text-xs font-bold text-gray-800 dark:text-white mb-2">当前持仓</h3>
              {mockPositions.length > 0 ? (
                <div className="space-y-2">
                  {mockPositions.map((position) => (
                    <div key={position.id} className="bg-white dark:bg-dark-card rounded-lg p-3 border border-gray-100 dark:border-dark-border">
                      <div className="flex justify-between items-start mb-1.5">
                        <div>
                          <p className="text-sm font-bold text-gray-800 dark:text-white">{position.symbol}</p>
                          <p className={`text-[10px] font-medium ${position.side === 'long' ? 'text-green-500' : 'text-red-500'}`}>
                            {position.side === 'long' ? '多仓' : '空仓'} {position.leverage}
                          </p>
                        </div>
                        <span className={`text-xs font-bold ${position.pnl.includes('+') ? 'text-green-500' : 'text-red-500'}`}>
                          {position.pnl}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                        <div>
                          <p className="text-gray-400">持仓数量</p>
                          <p className="font-medium text-gray-800 dark:text-white">{position.size}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">开仓价格</p>
                          <p className="font-medium text-gray-800 dark:text-white">{position.entryPrice}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">标记价格</p>
                          <p className="font-medium text-gray-800 dark:text-white">{position.markPrice}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">盈亏比例</p>
                          <p className={`font-medium ${position.pnl.includes('+') ? 'text-green-500' : 'text-red-500'}`}>
                            {position.pnlPercent}
                          </p>
                        </div>
                      </div>
                      <button className="w-full mt-2 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md text-xs font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition">
                        平仓
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-gray-400">
                  <p className="text-xs">暂无持仓</p>
                </div>
              )}
            </div>

            {/* Open Orders */}
            <div className="p-3">
              <h3 className="text-xs font-bold text-gray-800 dark:text-white mb-2">当前委托</h3>
              <div className="space-y-1.5">
                {mockOrders.filter(o => o.status === 'open').map((order) => (
                  <div key={order.id} className="bg-white dark:bg-dark-card rounded-lg p-2 border border-gray-100 dark:border-dark-border">
                    <div className="flex justify-between items-center">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        order.side === 'buy' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {order.side === 'buy' ? '买入' : '卖出'} {order.type === 'limit' ? '限价' : '市价'}
                      </span>
                      <button className="p-0.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition">
                        <X className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                    <div className="flex justify-between mt-1.5 text-xs">
                      <span className="text-gray-500 dark:text-gray-400">{order.price}</span>
                      <span className="font-medium text-gray-800 dark:text-white">{order.amount}</span>
                    </div>
                    <div className="flex justify-between mt-1 text-[10px] text-gray-400">
                      <span>总额: {order.total}</span>
                      <span>{order.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Success Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-dark-card rounded-2xl p-8 text-center animate-bounce">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowUpCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">订单提交成功</h3>
            <p className="text-gray-400">{orderSide === 'buy' ? '买入' : '卖出'} {orderAmount || '0'} BTC</p>
          </div>
        </div>
      )}
    </div>
  );
};
