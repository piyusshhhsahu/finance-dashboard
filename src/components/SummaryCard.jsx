export function SummaryCard({ title, amount, icon, type = 'default' }) {
  const isIncome = type === 'income';
  const isExpense = type === 'expense';

  return (
    <div className="bg-white dark:bg-darkCard rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800/60 flex items-center gap-4 transition-transform hover:-translate-y-1">
      <div className={`p-4 rounded-xl flex-shrink-0 ${isIncome ? 'bg-emerald-100/50 dark:bg-emerald-500/10 text-emerald-600' : isExpense ? 'bg-rose-100/50 dark:bg-rose-500/10 text-rose-600' : 'bg-indigo-100/50 dark:bg-indigo-500/10 text-indigo-600'}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{amount}</h3>
      </div>
    </div>
  );
}
