import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { LeftSidebar } from './components/LeftSidebar';

import { DashboardPage } from './pages/DashboardPage';
import { WalletPage } from './pages/WalletPage';
import { MarketPage } from './pages/MarketPage';
import { TradePage } from './pages/TradePage';
import { useDarkMode } from './hooks/useDarkMode';

function App() {
  const { isDark, toggleDarkMode } = useDarkMode();
  const [activeNav, setActiveNav] = useState('dashboard');

  const handleNavClick = (nav: string) => {
    setActiveNav(nav);
  };

  return (
    <Router>
      <div className="bg-gray-50 text-gray-800 dark:bg-dark-bg dark:text-gray-100 transition-colors duration-300 overflow-hidden h-screen flex">
        <LeftSidebar isDark={isDark} onToggleDarkMode={toggleDarkMode} activeNav={activeNav} onNavClick={handleNavClick} />
        
        <main className="flex-1 flex flex-col overflow-hidden relative bg-gray-50 dark:bg-dark-bg">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/market" element={<MarketPage />} />
            <Route path="/trade" element={<TradePage />} />
          </Routes>
        </main>
        
      </div>
    </Router>
  );
}

export default App;
