import  { useEffect, useState } from "react";
import { useCart } from "../contexts/CartContext";
import { ShoppingCart, Filter } from "lucide-react";

type Product = {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  stock_quantity: number;
};

export function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const response = await fetch("http://127.0.0.1:5000/products");
      const data = await response.json();

      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  }

  const categories = ["all", "pickles", "snacks", "combos"];

  const filtered =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    const qty = quantities[product.id] || 1;

    addToCart(product as any, qty);

    setQuantities((prev) => ({
      ...prev,
      [product.id]: qty,
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-600">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Our Products Collections
          </h1>
          <p className="text-slate-600">
            Fresh homemade pickles and snacks
          </p>
        </div>

        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <Filter size={20} className="text-slate-600 flex-shrink-0 mt-2" />

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition capitalize whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-orange-500 text-white"
                  : "bg-white text-slate-700 border border-slate-300 hover:border-orange-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <div className="h-48 overflow-hidden bg-slate-200">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {product.name}
                </h3>

                <p className="text-slate-600 text-sm mb-4">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-orange-600">
                    ₹{product.price}
                  </span>

                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    {product.stock_quantity} in stock
                  </span>
                </div>

                <div className="flex gap-2">
                  <input
                    type="number"
                    min="1"
                    value={quantities[product.id] || 1}
                    onChange={(e) =>
                      setQuantities((prev) => ({
                        ...prev,
                        [product.id]: Math.max(
                          1,
                          parseInt(e.target.value) || 1
                        ),
                      }))
                    }
                    className="w-16 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />

                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}