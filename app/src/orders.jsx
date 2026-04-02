import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function OrdersAdminAll() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("https://buy-nest.morningnews1.com/orders/admin/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(response.data.orders || []);
      } catch (err) {
        setError(err.response?.data?.error || err.response?.data?.message || "Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">All Orders</h2>
        <button onClick={handleLogout} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">Logout</button>
      </div>
      <div className="mb-4">
        <button onClick={() => navigate("/")} className="mr-2 text-blue-600 hover:underline">Login</button>
      </div>
      {loading && <div>Loading orders...</div>}
      {error && <div className="text-red-600 mb-4">{error}</div>}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg shadow">
          <thead>
            <tr>
              <th className="px-4 py-2 border">Order ID</th>
              <th className="px-4 py-2 border">Customer</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Created At</th>
              <th className="px-4 py-2 border">Items</th>
              <th className="px-4 py-2 border">Track</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && !loading ? (
              <tr>
                <td colSpan="6" className="text-center py-4">No orders found.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.order_id} className="align-top hover:bg-gray-50">
                  <td className="px-4 py-2 border font-semibold">{order.order_id}</td>
                  <td className="px-4 py-2 border">
                    <div className="font-medium">{order.customer?.name}</div>
                    <div className="text-xs text-gray-500">{order.customer?.email}</div>
                  </td>
                  <td className="px-4 py-2 border">{order.status}</td>
                  <td className="px-4 py-2 border text-xs">{new Date(order.created_at).toLocaleString()}</td>
                  <td className="px-4 py-2 border">
                    <ul className="space-y-2">
                      {order.items.map((item) => {
                        let images = [];
                        try {
                          images = JSON.parse(item.product.image);
                        } catch {
                          images = [];
                        }
                        return (
                          <li key={item.order_item_id} className="flex items-center gap-2 border-b pb-1 last:border-b-0 last:pb-0">
                            {images[0] && (
                              <img src={images[0]} alt={item.product.title} className="w-10 h-10 object-cover rounded" />
                            )}
                            <div>
                              <div className="font-semibold text-sm">{item.product.title}</div>
                              <div className="text-xs text-gray-500">Qty: {item.quantity} &times; {item.price.toLocaleString()} RWF</div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </td>
                  <td className="px-4 py-2 border">
                    <button onClick={() => navigate(`/track-order/${order.order_id}`)} className="text-blue-600 hover:underline">Track</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrdersAdminAll;