import { useState, useEffect } from 'react';
import { Order } from '../../types/product';

export default function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('orders');
    if (stored) {
      setOrders(JSON.parse(stored));
    }
  }, []);

  const getDiscountDisplay = (order: Order) => {
    if (!order.discountCode) return '-';
    return `${order.discountCode} (-$${order.discountAmount?.toFixed(2)})`;
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-white-900 mb-6">Monitor Your Orders</h2>

      {orders.length === 0 ? (
        <div className="bg-white-900 rounded-lg p-12 text-center bg-zinc-900">
          <p className="text-white text-lg">No orders yet</p>
          <p className="text-white text-sm mt-2">Orders will appear here when customers complete purchases</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white-900 rounded-lg p-6 border border-white-800">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-white text-sm mb-1">Order ID</p>
                  <p className="text-white font-mono text-sm">{order.id}</p>
                </div>
                <div>
                  <p className="text-white text-sm mb-1">Order Date</p>
                  <p className="text-white">{new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-white text-sm mb-1">Customer Name</p>
                  <p className="text-white">{order.customerName}</p>
                </div>
                <div>
                  <p className="text-white text-sm mb-1">Email</p>
                  <p className="text-white">{order.email}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-white text-sm mb-1">Address</p>
                  <p className="text-white">{order.address}</p>
                </div>
              </div>

              <div className="border-t border-white-800 pt-6 mb-6">
                <h4 className="text-white font-semibold mb-4">Items Ordered</h4>
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <div>
                        <p className="text-white">{item.name}</p>
                        <p className="text-white">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-white font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white-800/50 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <p className="text-white">Subtotal</p>
                    <p className="text-white">
                      $
                      {(
                        order.totalPrice +
                        (order.discountAmount || 0)
                      ).toFixed(2)}
                    </p>
                  </div>
                  {order.discountCode && (
                    <div className="flex justify-between text-sm">
                      <p className="text-white">Discount ({order.discountCode})</p>
                      <p className="text-green-400">-${order.discountAmount?.toFixed(2)}</p>
                    </div>
                  )}
                  <div className="flex justify-between text-lg border-t border-white-700 pt-2 mt-2">
                    <p className="text-white font-bold">Total</p>
                    <p className="text-white font-bold">${order.totalPrice.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
