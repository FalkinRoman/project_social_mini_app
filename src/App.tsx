import React, { useEffect } from 'react';
import ProfilePage from './pages/ProfilePage';

const App: React.FC = () => {
  useEffect(() => {
    // Инициализация Telegram Web App
    const tg = (window as any).Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setHeaderColor('#0D0D0D');
      tg.setBackgroundColor('#0D0D0D');
    }
  }, []);

  return <ProfilePage />;
};

export default App;
