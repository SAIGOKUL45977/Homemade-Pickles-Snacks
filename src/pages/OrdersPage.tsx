import { useEffect, useState } from "react";
import { Package } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:5000";

type OrderItem = {
  product_id: number;
  product_name: string;
  quantity: number;
  price: number;
};

type Order = {
  orderNumber: string;
  total: number;
  delivery_slot: string;
  created_at: string;
  items: OrderItem[];
};

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      const response = await fetch(`${API_BASE_URL}/orders`);
      if (!response.ok) {
        throw new Error("Unable to load orders");
      }

      const data = (await response.json()) as Order[];
      setOrders(data);
      setError("");
    } catch (fetchError) {
      console.error("Error fetching orders:", fetchError);
      setError("We couldn't load your orders right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-600">Loading orders...</div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Package size={48} className="mx-auto text-slate-400 mb-4" />
          <p className="text-slate-600 text-lg">{error || "No orders yet"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">My Orders</h1>

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.orderNumber}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <div className="flex justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-500">Order Number</p>
                  <p className="text-xl font-bold">{order.orderNumber}</p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-slate-500">Delivery Slot</p>
                  <p className="font-semibold">{order.delivery_slot}</p>
                </div>
              </div>

              <div className="border-t pt-4 space-y-3">
                {order.items?.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span>
                      {item.product_name} x {item.quantity}
                    </span>

                    <span>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t mt-4 pt-4 flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span className="text-orange-600">Rs. {order.total}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
