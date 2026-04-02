import { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_TRANSACTIONS } from '../data/mockData';

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [role, setRole] = useState('Viewer'); // 'Viewer' or 'Admin'
  const [theme, setTheme] = useState('light');
  	
  // Load initial theme from localStorage or system preference if desired
  useEffect(() => {
    const savedTheme = localStorage.getItem('finance_theme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return MOCK_TRANSACTIONS;
      }
    }
    return MOCK_TRANSACTIONS;
  });

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('finance_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const addTransaction = (t) => {
    if (role !== 'Admin') return;
    setTransactions(prev => [{ id: crypto.randomUUID(), ...t }, ...prev]);
  };

  const editTransaction = (id, updated) => {
    if (role !== 'Admin') return;
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  };

  const deleteTransaction = (id) => {
    if (role !== 'Admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const getSummary = () => {
    const income = transactions.filter(t => t.type === 'Income').reduce((acc, t) => acc + Number(t.amount), 0);
    const expenses = transactions.filter(t => t.type === 'Expense').reduce((acc, t) => acc + Number(t.amount), 0);
    const balance = income - expenses;
    return { income, expenses, balance };
  };

  const getSpendingByCategory = () => {
    const expenses = transactions.filter(t => t.type === 'Expense');
    const grouped = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});
    
    // Sort and format for Recharts
    return Object.keys(grouped).map(key => ({
      name: key,
      value: grouped[key]
    })).sort((a,b) => b.value - a.value);
  }

  return (
    <FinanceContext.Provider value={{
      role, setRole,
      theme, toggleTheme,
      transactions, addTransaction, editTransaction, deleteTransaction,
      getSummary, getSpendingByCategory
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  return useContext(FinanceContext);
}
