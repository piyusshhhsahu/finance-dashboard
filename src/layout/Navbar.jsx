import { Moon, Sun, Menu } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export function Navbar({ toggleSidebar }) {
  const { role, setRole, theme, toggleTheme } = useFinance();

  return (
    <header className="h-16 flex-shrink-0 bg-white dark:bg-darkCard border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-6 z-10 sticky top-0 transition-colors duration-200">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text text-transparent hidden sm:block">
          FinDash
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setRole('Viewer')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${role === 'Viewer' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
          >
            Viewer
          </button>
          <button
            onClick={() => setRole('Admin')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${role === 'Admin' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
          >
            Admin
          </button>
        </div>

        <button 
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>
      </div>
    </header>
  );
}
