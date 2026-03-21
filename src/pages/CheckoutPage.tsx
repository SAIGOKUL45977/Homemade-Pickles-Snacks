import React, { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:5000";

export function CheckoutPage({
  onBack,
  onSuccess,
}: {
  onBack: () => void;
  onSuccess: () => void;
}) {
  const { items, total, clearCart } = useCart();
  const { session } = useAuth();

  const [selectedSlot, setSelectedSlot] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "Default City",
    pincode: "",
  });

  useEffect(() => {
    if (session) {
      setFormData((prev) => ({
        ...prev,
        fullName: session.user.user_metadata?.full_name || "",
        email: session.user.email || "",
      }));
    }
  }, [session]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handlePlaceOrder = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!selectedSlot) {
      setError("Please select a delivery slot");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: formData,
          items,
          total,
          delivery_slot: selectedSlot,
          instructions,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order");
      }

      setOrderNumber(data.orderNumber || `ORD-${Date.now()}`);
      setOrderPlaced(true);
      clearCart();
    } catch (placeOrderError) {
      setError(
        placeOrderError instanceof Error
          ? placeOrderError.message
          : "Failed to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <p className="text-lg text-slate-600">Your cart is empty</p>
          <button
            onClick={onBack}
            className="mt-4 text-orange-600 font-semibold"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-md">
          <CheckCircle size={50} className="text-green-600 mx-auto mb-4" />

          <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>

          <p className="text-slate-500 mb-2">Your order number</p>

          <p className="text-lg font-bold mb-6">{orderNumber}</p>

          <button
            onClick={onSuccess}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition"
          >
            View Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center p-6">
      <div className="w-full max-w-5xl">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-orange-600 mb-6 font-medium hover:text-orange-700"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-6">Delivery Details</h2>

            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <input
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
                required
              />

              <input
                name="email"
                value={formData.email}
                disabled
                className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-gray-100"
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
                required
              />

              <input
                name="address"
                placeholder="Delivery Address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
                required
              />

              <input
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
              />

              <input
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
                required
              />

              <select
                value={selectedSlot}
                onChange={(event) => setSelectedSlot(event.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
                required
              >
                <option value="">Select Delivery Slot</option>
                <option value="10AM-12PM">10AM - 12PM</option>
                <option value="12PM-2PM">12PM - 2PM</option>
                <option value="2PM-4PM">2PM - 4PM</option>
                <option value="4PM-6PM">4PM - 6PM</option>
              </select>

              <textarea
                placeholder="Special Instructions"
                value={instructions}
                onChange={(event) => setInstructions(event.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3"
              />

              {error && <p className="text-red-500">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="bg-orange-500 hover:bg-orange-600 text-white w-full py-3 rounded-lg font-semibold transition disabled:opacity-50"
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>
            </form>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4">
              {items.map((item, index) => {
                const price = item.product.price;

                return (
                  <div key={index} className="flex justify-between border-b pb-2">
                    <span>
                      {item.product.name} x {item.quantity}
                    </span>

                    <span>Rs. {(price * item.quantity).toFixed(2)}</span>
                  </div>
                );
              })}

              <div className="border-t pt-4 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>Rs. {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
