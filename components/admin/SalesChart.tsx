
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 4500 },
  { name: 'May', sales: 6000 },
  { name: 'Jun', sales: 5500 },
];

const SalesChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-96">
        <h3 className="text-lg font-semibold text-brand-dark mb-4">Sales Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
            <LineChart
                data={data}
                margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 25,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="sales" stroke="#d4af37" activeDot={{ r: 8 }} strokeWidth={2} />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;
