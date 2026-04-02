export function InsightCard({ title, value, subValue, icon }) {
  return (
    <div className="bg-white dark:bg-darkCard rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex items-start gap-4 transition-transform hover:-translate-y-1">
      <div className="p-3 bg-primary-50 dark:bg-primary-500/10 text-primary-600 rounded-xl flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">{title}</h3>
        <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{value}</p>
        {subValue && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {subValue}
          </p>
        )}
      </div>
    </div>
  );
}
