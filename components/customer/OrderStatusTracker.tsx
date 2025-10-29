
import React from 'react';
import { Order } from '../../types';

interface OrderStatusTrackerProps {
  status: Order['status'];
}

const OrderStatusTracker: React.FC<OrderStatusTrackerProps> = ({ status }) => {
  const statuses: Order['status'][] = ['Pending', 'Shipped', 'Delivered'];
  const currentStatusIndex = statuses.indexOf(status);

  if (status === 'Cancelled') {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg text-center">
        <h3 className="text-xl font-semibold text-red-700">Order Cancelled</h3>
        <p className="mt-2 text-red-600">This order has been cancelled.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center">
        {statuses.map((s, index) => (
          <React.Fragment key={s}>
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-500 ${
                  index <= currentStatusIndex ? 'bg-brand-gold text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {index < currentStatusIndex ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <p className={`mt-2 text-sm text-center ${index <= currentStatusIndex ? 'font-semibold text-brand-dark' : 'text-gray-500'}`}>
                {s}
              </p>
            </div>
            {index < statuses.length - 1 && (
              <div
                className={`flex-1 h-1 transition-colors duration-500 mx-2 ${
                  index < currentStatusIndex ? 'bg-brand-gold' : 'bg-gray-200'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default OrderStatusTracker;
