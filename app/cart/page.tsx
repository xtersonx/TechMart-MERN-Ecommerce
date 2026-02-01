"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiPost } from "@/lib/api";
import type { Order } from "@/types/order";


export default function CartPage() {
  const router = useRouter();
  const { token } = useAuth();

  const { items, totalItems, totalPrice, setQuantity, removeFromCart, clearCart } =
    useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setCheckoutError(null);

    if (!token) {
      setCheckoutError("You must be logged in to checkout.");
      router.push("/login");
      return;
    }

    setIsCheckingOut(true);
    try {
      const payload = {
        items: items.map((i) => ({
          product: i.product._id,
          quantity: i.quantity,
        })),
      };

      const order = await apiPost<Order>("/api/orders", payload, token);

      clearCart();
      localStorage.setItem("techmart_last_order_id", order._id);

      router.push("/order-success");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Checkout failed";
      setCheckoutError(msg);
    } finally {
      setIsCheckingOut(false);
    }
  };

  // ... rest of your component (empty cart check + JSX) stays the same



  if (items.length === 0) {
    return (
      <main className="p-6">
        <h1 className="text-3xl font-bold">Cart</h1>
        <p className="mt-2 text-white/60">Your cart is empty.</p>

        <Link
          href="/"
          className="mt-6 inline-block rounded-xl bg-white px-4 py-2 font-semibold text-black hover:opacity-90"
        >
          Browse products
        </Link>
      </main>
    );
  }

  return (
    <main className="p-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold">Cart</h1>
            <p className="mt-2 text-white/60">
              {totalItems} item{totalItems === 1 ? "" : "s"}
            </p>
          </div>

          <button
            onClick={clearCart}
            className="rounded-xl border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
          >
            Clear cart
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Items */}
          <section className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product._id}
                className="flex gap-4 rounded-xl border border-white/20 bg-white/5 p-4"
              >
                <Link
                  href={`/product/${product._id}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </Link>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/product/${product._id}`}
                        className="font-semibold hover:underline"
                      >
                        {product.name}
                      </Link>
                      <div className="mt-1 text-sm text-white/60">
                        {product.category}
                      </div>
                    </div>

                    <div className="font-bold">${product.price.toFixed(2)}</div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    {/* Quantity controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setQuantity(product._id, quantity - 1)}
                        className="h-9 w-9 rounded-lg border border-white/20 hover:bg-white/10"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>

                      <input
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(product._id, Number(e.target.value))
                        }
                        className="h-9 w-14 rounded-lg border border-white/20 bg-transparent text-center outline-none"
                        inputMode="numeric"
                      />

                      <button
                        onClick={() => setQuantity(product._id, quantity + 1)}
                        className="h-9 w-9 rounded-lg border border-white/20 hover:bg-white/10"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>

                      <span className="ml-2 text-xs text-white/50">
                        Max: {product.stock}
                      </span>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(product._id)}
                      className="text-sm text-red-300 hover:text-red-200"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-3 text-sm text-white/70">
                    Item total:{" "}
                    <span className="font-semibold">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Summary */}
          <aside className="h-fit rounded-xl border border-white/20 bg-white/5 p-4">
            <h2 className="text-lg font-semibold">Summary</h2>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-white/60">Subtotal</span>
                <span className="font-semibold">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-white/60">Shipping</span>
                <span className="text-white/60">Free (demo)</span>
              </div>

              <div className="mt-3 border-t border-white/10 pt-3 flex justify-between text-base">
                <span>Total</span>
                <span className="font-bold">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {checkoutError && (
  <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
    {checkoutError}
  </div>
)}

<button
  onClick={handleCheckout}
  disabled={isCheckingOut}
  className="mt-5 w-full rounded-xl bg-white px-4 py-2 font-semibold text-black hover:opacity-90 disabled:opacity-50"
>
  {isCheckingOut ? "Placing order..." : "Checkout"}
</button>


            <p className="mt-2 text-xs text-white/50">
              Checkout will create an order in the backend later.
            </p>
          </aside>
        </div>
      </div>
    </main>
    
  );
}
