import React from 'react';
import type { Order } from '../../types/orderDto';
import { formatDate } from '../../utils/formatters';
import OrderStatusBadge from './OrderStatusBadge';
import { Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface OrderCardProps {
  order: Order;
}

const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/orders/${order.id}`)}
      className="border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded-lg flex items-center justify-center">
            <Package className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Order #{order.id.slice(0, 8)}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {formatDate(order.createdAt)}
            </p>
          </div>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {order.items.length} item{order.items.length > 1 ? 's' : ''}
        </p>
        <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
          ${order.totalAmount.toFixed(2)}
        </p>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Delivered to: {order.customerInfo.address}
        </p>
      </div>
    </div>
  );
};

export default OrderCard;
