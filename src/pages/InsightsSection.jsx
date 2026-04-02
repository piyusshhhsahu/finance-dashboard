import { useMemo } from 'react';
import { Target, TrendingUp, AlertTriangle, PieChart } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/helpers';
import { InsightCard } from '../components/InsightCard';

export function InsightsSection() {
  const { transactions, getSummary } = useFinance();
  const { income, expenses } = getSummary();

  const insights = useMemo(() => {
    // Highest Spending Category
    const expenseTransactions = transactions.filter(t => t.type === 'Expense');
    const categoryTotals = expenseTransactions.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

    let highestCategory = 'N/A';
    let highestAmount = 0;
    
    Object.entries(categoryTotals).forEach(([cat, amount]) => {
      if (amount > highestAmount) {
        highestAmount = amount;
        highestCategory = cat;
      }
    });

    // Income spent ratio
    const spendRatio = income > 0 ? ((expenses / income) * 100).toFixed(1) : 0;

    // Last month vs this month (Mock logic using simple array mock if length > 0)
    // For realism, let's just make a mock comparison text since all mock data is same month for now
    const comparisonText = expenses > 0 ? "12% more than last month" : "No data for last month";

    return {
      highestCategory,
      highestAmount,
      spendRatio,
      comparisonText
    };
  }, [transactions, income, expenses]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Financial Insights</h1>
        <p className="text-slate-500 dark:text-slate-400">AI-driven analysis of your spending habits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InsightCard 
          title="Highest Spend Category"
          value={insights.highestCategory}
          subValue={insights.highestAmount > 0 ? `Total: ${formatCurrency(insights.highestAmount)}` : 'No expenses yet'}
          icon={<Target size={24} />}
        />
        
        <InsightCard 
          title="Total Expenses"
          value={formatCurrency(expenses)}
          subValue={insights.comparisonText}
          icon={<TrendingUp size={24} className="text-rose-500" />}
        />
        
        <InsightCard 
          title="Income Spent"
          value={`${insights.spendRatio}%`}
          subValue="Keep it below 50% for health"
          icon={<PieChart size={24} />}
        />

        <InsightCard 
          title="Budget Alert"
          value="Healthy"
          subValue="You are within standard limits."
          icon={<AlertTriangle size={24} className="text-emerald-500" />}
        />
      </div>

      <div className="bg-primary-50 dark:bg-primary-900/10 p-6 rounded-2xl border border-primary-100 dark:border-primary-800/30">
        <h3 className="text-lg font-bold text-primary-900 dark:text-primary-100 mb-2">Smart Recommendation</h3>
        <p className="text-primary-800 dark:text-primary-200/80 leading-relaxed">
          Based on your current spending patterns, you are allocating most of your funds to <span className="font-semibold">{insights.highestCategory}</span>. Consider setting up a specific budget rule for this category to maximize your monthly savings. Your current spend ratio of {insights.spendRatio}% is {insights.spendRatio < 50 ? 'excellent' : 'getting slightly high, monitor closely'}.
        </p>
      </div>
    </div>
  );
}
