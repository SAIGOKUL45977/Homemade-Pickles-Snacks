import  { useState } from "react";

export function AdminPage() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image_url: "",
    stock_quantity: "",
  });

  const handleChange = (e: any) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch("http://127.0.0.1:5000/add-product", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    alert("Product added!");
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input name="name" placeholder="Product Name" onChange={handleChange} className="border p-2 w-full"/>

        <input name="description" placeholder="Description" onChange={handleChange} className="border p-2 w-full"/>

        <input name="price" placeholder="Price" onChange={handleChange} className="border p-2 w-full"/>

        <input name="category" placeholder="Category" onChange={handleChange} className="border p-2 w-full"/>

        <input name="image_url" placeholder="Image URL" onChange={handleChange} className="border p-2 w-full"/>

        <input name="stock_quantity" placeholder="Stock Quantity" onChange={handleChange} className="border p-2 w-full"/>

        <button className="bg-orange-500 text-white px-4 py-2 rounded">
          Add Product
        </button>

      </form>
    </div>
  );
}