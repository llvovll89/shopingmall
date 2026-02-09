import React, { useEffect, useState } from 'react';
import { getAllOrders } from '../../services/orderService';
import { getAllProducts } from '../../services/productService';
import type { Order } from '../../types/orderDto';
import type { Product } from '../../types/productDto';
import StatCard from '../../components/admin/StatCard';
import { DollarSign, Package, ShoppingBag, TrendingUp } from 'lucide-react';
import Loading from '../../components/common/Loading';

const AdminDashboard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [ordersData, productsData] = await Promise.all([
          getAllOrders(),
          getAllProducts(),
        ]);
        setOrders(ordersData);
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Loading fullScreen message="Loading dashboard..." />;
  }

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={DollarSign}
          title="Total Revenue"
          value={`$${totalRevenue.toFixed(2)}`}
        />
        <StatCard
          icon={ShoppingBag}
          title="Total Orders"
          value={totalOrders}
        />
        <StatCard
          icon={Package}
          title="Total Products"
          value={totalProducts}
        />
        <StatCard
          icon={TrendingUp}
          title="Avg Order Value"
          value={totalOrders > 0 ? `$${(totalRevenue / totalOrders).toFixed(2)}` : '$0'}
        />
      </div>

      <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Recent Orders
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="text-left py-3 text-gray-600 dark:text-gray-400">Order ID</th>
                <th className="text-left py-3 text-gray-600 dark:text-gray-400">Customer</th>
                <th className="text-left py-3 text-gray-600 dark:text-gray-400">Amount</th>
                <th className="text-left py-3 text-gray-600 dark:text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="border-b border-gray-200 dark:border-gray-800">
                  <td className="py-3 text-gray-900 dark:text-gray-100">
                    #{order.id.slice(0, 8)}
                  </td>
                  <td className="py-3 text-gray-900 dark:text-gray-100">
                    {order.customerInfo.name}
                  </td>
                  <td className="py-3 text-gray-900 dark:text-gray-100">
                    ${order.totalAmount.toFixed(2)}
                  </td>
                  <td className="py-3">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
