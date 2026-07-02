import { useState } from 'react';

interface ChartSectionProps {
  btcPrice: string;
}

const chartPaths = {
  '1H': {
    path: 'M0,100 L20,90 L40,110 L60,105 L80,120 L120,80 L140,85 L180,40 L220,50 L260,30 L300,45 L340,20 L380,25 L400,10 L400,200 L0,200 Z',
    line: 'M0,100 L20,90 L40,110 L60,105 L80,120 L120,80 L140,85 L180,40 L220,50 L260,30 L300,45 L340,20 L380,25 L400,10',
  },
  '1D': {
    path: 'M0,150 C20,140 40,160 60,130 S100,100 120,110 S160,80 180,90 S220,60 250,70 S300,40 350,50 L400,30 L400,200 L0,200 Z',
    line: 'M0,150 C20,140 40,160 60,130 S100,100 120,110 S160,80 180,90 S220,60 250,70 S300,40 350,50 L400,30',
  },
  '1W': {
    path: 'M0,80 L40,90 L80,70 L120,100 L160,140 L200,120 L240,110 L280,90 L320,60 L360,40 L400,20 L400,200 L0,200 Z',
    line: 'M0,80 L40,90 L80,70 L120,100 L160,140 L200,120 L240,110 L280,90 L320,60 L360,40 L400,20',
  },
  '1M': {
    path: 'M0,180 C50,180 100,100 150,120 S250,150 300,80 S350,20 400,40 L400,200 L0,200 Z',
    line: 'M0,180 C50,180 100,100 150,120 S250,150 300,80 S350,20 400,40',
  },
};

export const ChartSection = ({ btcPrice }: ChartSectionProps) => {
  const [activePeriod, setActivePeriod] = useState('1D');

  const periods = ['1H', '1D', '1W', '1M'];

  return (
    <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-dark-border">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <img src="https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=026" className="w-6 h-6" />
            BTC/USD
          </h2>
          <span className="text-2xl font-bold text-gray-800 dark:text-white">{btcPrice}</span>
        </div>
        <div className="flex gap-2 text-xs font-semibold bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          {periods.map((period) => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-3 py-1 rounded-md transition ${
                activePeriod === period
                  ? 'bg-white dark:bg-gray-700 shadow text-primary-500'
                  : 'text-gray-500 hover:text-gray-800 dark:hover:text-white'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Visualization */}
      <div className="relative h-72 w-full group">
        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-50">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-full h-px bg-gray-100 dark:bg-gray-800 border-dashed" />
          ))}
        </div>

        {/* SVG Chart */}
        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 200">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Dynamic Path */}
          <path
            id="chart-path"
            d={chartPaths[activePeriod as keyof typeof chartPaths].path}
            fill="url(#chartGradient)"
            className="transition-all duration-700 ease-in-out"
          />

          <path
            id="chart-line"
            d={chartPaths[activePeriod as keyof typeof chartPaths].line}
            fill="none"
            stroke="#10b981"
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out shadow-lg drop-shadow-lg"
          />

          {/* Active Price Dot */}
          <circle cx={400} cy={30} r={4} fill="white" stroke="#10b981" strokeWidth={2} className="animate-pulse" />
        </svg>

        {/* Tooltip Overlay */}
        <div className="absolute top-10 right-20 bg-gray-900/90 text-white px-3 py-2 rounded-lg text-xs backdrop-blur hidden group-hover:block transition pointer-events-none">
          <p className="text-gray-400">价格</p>
          <p className="font-bold">$98,120.44</p>
        </div>
      </div>
    </div>
  );
};
