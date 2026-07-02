import { useState, useEffect, useCallback } from 'react';

interface PriceState {
  btcPrice: string;
  ethPrice: string;
  btcDirection: 'up' | 'down';
  ethDirection: 'up' | 'down';
}

export const useLivePrice = () => {
  const [prices, setPrices] = useState<PriceState>({
    btcPrice: '$98,420',
    ethPrice: '$3,450',
    btcDirection: 'up',
    ethDirection: 'down',
  });

  const updatePrice = useCallback((currentPrice: string): { newPrice: string; isUp: boolean } => {
    const numericPrice = parseInt(currentPrice.replace(/[$,]/g, ''));
    const isUp = Math.random() > 0.5;
    const change = Math.floor(Math.random() * 50);
    const newNumericPrice = isUp ? numericPrice + change : numericPrice - change;
    return {
      newPrice: '$' + newNumericPrice.toLocaleString(),
      isUp,
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => {
        const btcUpdate = updatePrice(prev.btcPrice);
        const ethUpdate = updatePrice(prev.ethPrice);
        
        return {
          btcPrice: btcUpdate.newPrice,
          ethPrice: ethUpdate.newPrice,
          btcDirection: btcUpdate.isUp ? 'up' : 'down',
          ethDirection: ethUpdate.isUp ? 'up' : 'down',
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [updatePrice]);

  return prices;
};
