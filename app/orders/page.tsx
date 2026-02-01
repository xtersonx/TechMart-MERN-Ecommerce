"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiGet } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import type { Order } from "@/types/order";

export default function OrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      if (!token) {
        setError("Please login to view your orders.");
        setLoading(false);
        return;
      }

      try {
        const data = await apiGet<Order[]>("/api/orders/my-orders", token);
        setOrders(data);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [token]);

  return (
    <main className="p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">My Orders</h1>

        {loading && <p className="mt-3 text-white/60">Loading...</p>}

        {error && (
          <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
            {error}{" "}
            <Link href="/login" className="underline">
              Login
            </Link>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <p className="mt-3 text-white/60">No orders yet.</p>
        )}

        <div className="mt-6 space-y-3">
          {orders.map((o) => (
            <div
              key={o._id}
              className="rounded-xl border border-white/20 bg-white/5 p-4"
            >
              <div className="text-sm text-white/60 break-all">Order: {o._id}</div>
              <div className="mt-2 font-semibold">
                Total: ${Number(o.totalPrice).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
