import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { Sidebar } from './Sidebar';
import { SearchOverlay } from './SearchOverlay';

export function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-background">
      <Header onSearchOpen={() => setSearchOpen(true)} />
      <div className="flex flex-row-reverse max-w-[1200px] mx-auto">
        <Sidebar />
        <main className="flex-1 min-w-0 px-4 py-4 pb-24 md:pb-6 md:px-6">
          <Outlet />
        </main>
      </div>
      <BottomNav />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
