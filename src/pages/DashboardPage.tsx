import { MarketCards } from '../components/MarketCards';
import { ChartSection } from '../components/ChartSection';
import { RecentActivity } from '../components/RecentActivity';
import { Watchlist } from '../components/Watchlist';
import { Header } from '../components/Header';
import { useLivePrice } from '../hooks/useLivePrice';

export const DashboardPage = () => {
  const { btcPrice, ethPrice, btcDirection, ethDirection } = useLivePrice();

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar">
      <Header />
      <div className="px-8 pb-8">
        <MarketCards 
          btcPrice={btcPrice} 
          btcDirection={btcDirection}
          ethPrice={ethPrice}
          ethDirection={ethDirection}
        />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <ChartSection btcPrice={btcPrice} />
        <RecentActivity />
      </div>
      
      <Watchlist />
      </div>
    </div>
  );
};
