
import React from 'react';

const StatCard: React.FC<{ title: string; value: string; change?: string; changeType?: 'increase' | 'decrease' }> = ({ title, value, change, changeType }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <p className="text-3xl font-semibold text-brand-dark mt-2">{value}</p>
            {change && (
                <p className={`text-sm mt-2 ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
                    {change} from last month
                </p>
            )}
        </div>
    );
};

const DashboardStats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="$4,890" change="+12.5%" changeType="increase" />
        <StatCard title="Total Sales" value="375" change="+8.2%" changeType="increase" />
        <StatCard title="New Customers" value="42" change="-2.1%" changeType="decrease" />
        <StatCard title="Pending Orders" value="12" />
    </div>
  );
};

export default DashboardStats;
