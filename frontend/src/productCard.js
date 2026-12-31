import axiosInstance from "./axiosInstance";
import { useState } from "react";

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

const fallbackImage = (title) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700">
    <defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#eef2ff"/><stop offset="1" stop-color="#f5f3ff"/></linearGradient></defs>
    <rect width="900" height="700" fill="url(#bg)"/>
    <rect x="290" y="155" width="320" height="260" rx="36" fill="#4f46e5" opacity=".12"/>
    <text x="450" y="335" text-anchor="middle" font-size="150">🛍️</text>
    <text x="450" y="510" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#312e81">${title.replace(/&/g, "and")}</text>
    <text x="450" y="556" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#6366f1">ShopNow product</text>
  </svg>` )}`;

const ProductCard = ({ productId, cartItemId, itemName, price, originalPrice, rating, ratingCount, description, color, image, quantity, mode = "catalog", onCartChange }) => {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [imageFailed, setImageFailed] = useState(false);

  const notify = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 2200);
  };

  const addToCart = async () => {
    setBusy(true);
    try {
      await axiosInstance.post("/Cart", { productId });
      notify("Added to cart");
    } catch (error) {
      notify(error.response?.status === 401 ? "Please log in to add items" : "Could not update cart");
    } finally {
      setBusy(false);
    }
  };

  const changeQuantity = async (nextQuantity) => {
    if (nextQuantity < 1) return;
    setBusy(true);
    try {
      await axiosInstance.put(`/Cart/${cartItemId}`, { quantity: nextQuantity });
      onCartChange();
    } catch {
      notify("Could not update quantity");
    } finally {
      setBusy(false);
    }
  };

  const removeItem = async () => {
    setBusy(true);
    try {
      await axiosInstance.delete(`/Cart/${cartItemId}`);
      onCartChange();
    } catch {
      notify("Could not remove item");
    } finally {
      setBusy(false);
    }
  };

  const discount = originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : null;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/70">
      <div className="relative h-52 overflow-hidden bg-slate-50 p-4">
        <img src={imageFailed ? fallbackImage(itemName) : image} onError={() => setImageFailed(true)} alt={itemName} className="h-full w-full object-contain transition duration-300 group-hover:scale-105" />
        {discount && <span className="absolute left-3 top-3 rounded-md bg-emerald-600 px-2 py-1 text-[11px] font-bold text-white">{discount}% off</span>}
        {color && <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-slate-600 shadow-sm">{color}</span>}
      </div>

      <div className="p-4">
        <h2 className="min-h-11 text-sm font-semibold leading-5 text-slate-800">{itemName}</h2>
        <div className="mt-2 flex items-center gap-2 text-xs">
          {rating && <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-bold text-white">{rating} ★</span>}
          {ratingCount && <span className="text-slate-400">{Number(ratingCount).toLocaleString("en-IN")} ratings</span>}
        </div>
        <p className="mt-3 min-h-10 text-xs leading-5 text-slate-500">{description}</p>
        <div className="mt-4 flex items-end gap-2">
          <span className="text-xl font-bold text-slate-900">{money(price)}</span>
          {originalPrice && <span className="pb-0.5 text-xs text-slate-400 line-through">{money(originalPrice)}</span>}
        </div>

        {mode === "cart" ? (
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50">
              <button aria-label={`Decrease ${itemName} quantity`} disabled={busy || quantity <= 1} onClick={() => changeQuantity(quantity - 1)} className="px-3 py-1.5 text-lg font-bold text-indigo-600 disabled:text-slate-300">−</button>
              <span className="min-w-8 text-center text-sm font-bold text-slate-700">{quantity}</span>
              <button aria-label={`Increase ${itemName} quantity`} disabled={busy} onClick={() => changeQuantity(quantity + 1)} className="px-3 py-1.5 text-lg font-bold text-indigo-600 disabled:text-slate-300">+</button>
            </div>
            <button disabled={busy} onClick={removeItem} className="text-xs font-semibold text-rose-600 hover:text-rose-700 disabled:opacity-50">Remove</button>
          </div>
        ) : (
          <button disabled={busy} onClick={addToCart} className="mt-4 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 disabled:opacity-60">
            {busy ? "Updating…" : "Add to cart"}
          </button>
        )}
        {message && <p className="mt-2 text-xs font-medium text-indigo-600">{message}</p>}
      </div>
    </article>
  );
};

export default ProductCard;
