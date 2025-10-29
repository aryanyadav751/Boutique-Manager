
import React from 'react';
import DashboardStats from '../../components/admin/DashboardStats';
import SalesChart from '../../components/admin/SalesChart';

const AdminDashboardPage: React.FC = () => {
  return (
    <div>
        <h1 className="text-3xl font-bold text-brand-dark mb-8">Dashboard</h1>
        <DashboardStats />
        <div className="mt-8">
            <SalesChart />
        </div>
    </div>
  );
};

export default AdminDashboardPage;
