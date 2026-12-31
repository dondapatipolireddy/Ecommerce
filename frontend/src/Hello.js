import axiosInstance from "./axiosInstance";
import { useEffect, useState } from "react";
import ProductCard from "./productCard";

const categories = [
  ["Electronics", "💻"], ["Groceries", "🛒"], ["Books", "📚"],
  ["Furniture", "🪑"], ["Fashion", "👗"], ["BeautyProducts", "💄"],
  ["Sports", "⚽"], ["Home", "🏠"], ["Food & Health", "🥗"]
];

export const Category = ({ searchTerm }) => {
  const [products, setProducts] = useState([]);
  const [catalogProducts, setCatalogProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Top recommendations");
  const [loading, setLoading] = useState(false);

  const loadTopRecommendations = async () => {
    setLoading(true);
    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        axiosInstance.get("/products"), axiosInstance.get("/Category")
      ]);
      const categoryNames = Object.fromEntries(categoriesResponse.data.data.map((category) => [category._id, category.type_product]));
      const catalog = productsResponse.data.data.map((product) => ({
        ...product,
        category: typeof product.category === "string"
          ? { type_product: categoryNames[product.category] || "Other" }
          : product.category
      }));
      setCatalogProducts(catalog);
      const grouped = catalog.reduce((result, product) => {
        const name = product.category?.type_product || "Other";
        (result[name] ||= []).push(product);
        return result;
      }, {});
      // Two items per category gives a genuinely mixed first view instead of one category block.
      const mixed = [];
      for (let index = 0; index < 2; index += 1) {
        categories.forEach(([name]) => { if (grouped[name]?.[index]) mixed.push(grouped[name][index]); });
      }
      setProducts(mixed);
    } catch (error) {
      setProducts([]);
      console.error("Could not fetch recommendations", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTopRecommendations(); }, []);

  useEffect(() => {
    const query = searchTerm.trim();
    if (!catalogProducts.length) return undefined;
    if (!query) {
      const grouped = catalogProducts.reduce((result, product) => {
        const name = product.category?.type_product || "Other";
        (result[name] ||= []).push(product);
        return result;
      }, {});
      const mixed = [];
      for (let index = 0; index < 2; index += 1) {
        categories.forEach(([name]) => { if (grouped[name]?.[index]) mixed.push(grouped[name][index]); });
      }
      setActiveCategory("Top recommendations");
      setProducts(mixed);
      return undefined;
    }
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setActiveCategory(`Search results for “${query}”`);
      try {
        const normalizedQuery = query.toLowerCase();
        setProducts(catalogProducts.filter((product) =>
          [product.itemName, product.description, product.color]
            .filter(Boolean)
            .some((value) => value.toLowerCase().includes(normalizedQuery))
        ));
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchTerm, catalogProducts]);

  

  const selectCategory = async (category) => {
    setActiveCategory(category);
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/products/${encodeURIComponent(category)}`);
      setProducts(response.data.data);
    } catch (error) {
      setProducts([]);
      console.error("Could not fetch products", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-6 pb-8">
      <aside className="h-fit w-56 shrink-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <p className="px-2 pb-3 text-xs font-bold uppercase tracking-widest text-slate-400">Shop by category</p>
        <div className="space-y-1">
          {categories.map(([label, icon]) => <button key={label} onClick={() => selectCategory(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${activeCategory === label ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"}`}><span>{icon}</span>{label}</button>)}
        </div>
      </aside>
      <section className="min-w-0 flex-1">
        {loading && <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" /></div>}
        {!loading && activeCategory && products.length === 0 && <div className="flex h-64 items-center justify-center text-slate-400">No products found in this category.</div>}
        {!loading && products.length > 0 && <><div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-indigo-600">{activeCategory}</p><h1 className="text-2xl font-bold text-slate-900">Top picks for you</h1></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">{products.length} products</span></div><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{products.map((item) => <ProductCard key={item._id} productId={item._id} {...item} />)}</div></>}
      </section>
    </div>
  );
};

export const Account = ({ user }) => <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"><div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-600 text-2xl font-bold text-white">{user?.userName?.slice(0, 2).toUpperCase() || "👤"}</div><h2 className="text-2xl font-bold text-slate-800">{user?.userName || "My Account"}</h2><p className="mt-1 text-sm text-slate-500">{user?.email || "Please log in to view your account"}</p></div>;

export const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const refreshCart = async () => {
    try {
      const response = await axiosInstance.get("/Cart");
      setCartItems(response.data.data);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.status === 401 ? "Please log in to view your cart." : "Could not load your cart.");
    } finally { setLoading(false); }
  };
  useEffect(() => { refreshCart(); }, []);
  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" /></div>;
  if (error) return <div className="flex h-64 items-center justify-center text-slate-500">{error}</div>;
  if (!cartItems.length) return <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 text-slate-400"><span className="mb-3 text-5xl">🛒</span><h3 className="font-bold text-slate-600">Your cart is empty</h3><p className="text-sm">Add something you love from Categories.</p></div>;
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  return <div className="flex gap-6 pb-8"><section className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{cartItems.map((item) => <ProductCard key={item._id} cartItemId={item._id} quantity={item.quantity} mode="cart" onCartChange={refreshCart} {...item} />)}</section><aside className="h-fit w-72 shrink-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="border-b border-slate-100 pb-4 text-lg font-bold text-slate-800">Price details</h2><div className="space-y-3 py-4 text-sm text-slate-600"><div className="flex justify-between"><span>Price ({itemCount} items)</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div><div className="flex justify-between"><span>Delivery</span><span className="font-semibold text-emerald-600">Free</span></div></div><div className="flex justify-between border-t border-dashed pt-4 text-base font-bold text-slate-900"><span>Total amount</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div><button className="mt-5 w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-white transition hover:bg-orange-600">Place order</button></aside></div>;
};
