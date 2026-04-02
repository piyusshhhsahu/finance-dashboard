import { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import { DashboardLayout } from './layout/DashboardLayout';
import { DashboardOverview } from './pages/DashboardOverview';
import { TransactionsPage } from './pages/TransactionsPage';
import { InsightsSection } from './pages/InsightsSection';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <FinanceProvider>
      <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
        {activeTab === 'overview' && <DashboardOverview setActiveTab={setActiveTab} />}
        {activeTab === 'transactions' && <TransactionsPage />}
        {activeTab === 'insights' && <InsightsSection />}
      </DashboardLayout>
    </FinanceProvider>
  );
}

export default App;
