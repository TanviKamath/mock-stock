import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const menu = [
  { name: 'Dashboard', to: '/dashboard' },
  { name: 'Products', to: '/products' },
  { name: 'Receipts', to: '/receipts' },
  { name: 'Delivery Orders', to: '/delivery-orders' },
  { name: 'Internal Transfers', to: '/internal-transfers' },
  { name: 'Stock Adjustments', to: '/stock-adjustments' },
  { name: 'Move History', to: '/move-history' },
  { name: 'Settings', to: '/settings' },
];

const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Simple way to guess page title from menu
  const currentMenu = menu.find(item => pathname.startsWith(item.to))?.name || 'Dashboard';

  return (
    <div className="flex h-screen bg-dark-bg text-dark-text">
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-56 border-r border-dark-border bg-dark-surface fixed left-0 top-0 bottom-0 z-30">
        <div className="px-6 h-16 flex items-center font-bold text-xl tracking-wide text-dark-accent border-b border-dark-border select-none">StockMaster</div>
        <nav className="flex-1 py-4 overflow-auto">
          <ul>
            {menu.map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    'block px-6 py-2.5 mb-1 rounded-md transition text-sm font-medium' +
                    (isActive || pathname.startsWith(link.to)
                      ? ' bg-dark-accent text-white'
                      : ' text-dark-text hover:bg-dark-border')
                  }
                  end={link.to === '/dashboard'}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 ml-0 md:ml-56">
        {/* Topbar */}
        <header className="w-full h-16 flex items-center justify-between border-b border-dark-border px-4 sm:px-8 bg-dark-surface sticky top-0 z-20">
          <h1 className="font-semibold text-lg md:text-xl tracking-wide">{currentMenu}</h1>
          <div className="flex items-center gap-4">
            <div className="relative max-w-xs w-40 hidden sm:block">
              <input
                className="w-full px-3 py-1.5 rounded-md bg-dark-bg text-dark-text border border-dark-border focus:border-dark-accent placeholder-dark-muted outline-none text-sm"
                placeholder="Search..."
                disabled
              />
            </div>
            <button title="Notifications" className="w-8 h-8 rounded hover:bg-dark-border flex items-center justify-center text-dark-muted">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405C18.79 15.21 18 13.7 18 12V8c0-3.07-1.64-5.64-5-5.91V2a2 2 0 1 0-4 0v.09C5.64 2.36 4 4.92 4 8v4c0 1.7-.79 3.21-2.595 3.595L1 17h5m9 0a3 3 0 1 1-6 0m6 0H9"/></svg>
            </button>
            {/* User avatar dropdown */}
            <div className="relative">
              <button className="flex items-center gap-2 px-2 py-1 rounded hover:bg-dark-border" onClick={() => setUserMenuOpen(v => !v)}>
                <img src="https://i.pravatar.cc/32?u=stockmaster" alt="User" className="h-8 w-8 rounded-full" />
                <span className="hidden sm:block font-medium text-sm">Admin</span>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M5 8l5 5 5-5" stroke="currentColor"/></svg>
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-dark-surface border border-dark-border rounded-md shadow-xl z-50">
                  <button onClick={() => setUserMenuOpen(false)} className="w-full text-left px-4 py-2 text-sm hover:bg-dark-border" >Profile</button>
                  <button onClick={() => setUserMenuOpen(false)} className="w-full text-left px-4 py-2 text-sm hover:bg-dark-border" >Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>
        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-8 bg-dark-bg min-h-0 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppShell;
