import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:5000";

export function AdminPage() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image_url: "",
    stock_quantity: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setProduct((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/add-product`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add product");
      }

      setMessage("Product added successfully.");
      setProduct({
        name: "",
        description: "",
        price: "",
        category: "",
        image_url: "",
        stock_quantity: "",
      });
    } catch (submitError) {
      setMessage(
        submitError instanceof Error
          ? submitError.message
          : "Failed to add product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {message && (
          <div className="rounded border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            {message}
          </div>
        )}

        <input
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <input
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <input
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <input
          name="image_url"
          placeholder="Image URL"
          value={product.image_url}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <input
          name="stock_quantity"
          placeholder="Stock Quantity"
          value={product.stock_quantity}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <button
          disabled={loading}
          className="bg-orange-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
