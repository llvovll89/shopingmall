import React, { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '../../services/orderService';
import type { Order, OrderStatus } from '../../types/orderDto';
import OrderStatusBadge from '../../components/order/OrderStatusBadge';
import { formatDate } from '../../utils/formatters';
import Loading from '../../components/common/Loading';

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const ordersData = await getAllOrders();
      setOrders(ordersData);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  if (loading) {
    return <Loading fullScreen message="Loading orders..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        Manage Orders
      </h1>

      <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400">Order ID</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400">Customer</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400">Date</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400">Items</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400">Total</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400">Status</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-gray-200 dark:border-gray-800">
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100">
                    #{order.id.slice(0, 8)}
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-gray-900 dark:text-gray-100 font-medium">
                        {order.customerInfo.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {order.customerInfo.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100">
                    {order.items.length}
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100 font-semibold">
                    ${order.totalAmount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                      className="px-3 py-1 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-black text-gray-900 dark:text-gray-100 text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {orders.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 dark:text-gray-400">No orders found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
