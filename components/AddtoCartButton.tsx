"use client";

import type { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product, 1)}
      className="mt-6 rounded-xl bg-white px-4 py-2 text-black font-semibold hover:opacity-90 disabled:opacity-50"
      disabled={product.stock === 0}
    >
      Add to cart
    </button>
  );
}
