'use client';

import { useTheme } from './ThemeProvider';
import { Sun, Moon, Bell, LogOut, Menu } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar({ onMenuClick }: { readonly onMenuClick?: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="fixed top-0 right-0 left-0 z-30 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800 pl-16">
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center gap-4">
          {onMenuClick && (
            <button onClick={onMenuClick} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden">
              <Menu size={20} />
            </button>
          )}
          <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            Panel de Administracion
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {user && (
            <div className="flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-gray-800">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{user.nombre}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.rol}</p>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-lg hover:bg-red-50 text-gray-600 dark:text-gray-300 hover:text-red-600 transition-colors"
                title="Cerrar sesion"
              >
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
