"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrderSuccessPage() {
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    setOrderId(localStorage.getItem("techmart_last_order_id"));
  }, []);

  return (
    <main className="p-6">
      <div className="mx-auto max-w-md rounded-xl border border-white/20 bg-white/5 p-6">
        <h1 className="text-3xl font-bold">Order confirmed ✅</h1>

        <p className="mt-3 text-white/70">
          Your order has been created successfully.
        </p>

        {orderId && (
          <p className="mt-3 text-sm text-white/60 break-all">
            Order ID: <span className="text-white">{orderId}</span>
          </p>
        )}

        <div className="mt-6 flex gap-3">
          <Link
            href="/"
            className="rounded-xl bg-white px-4 py-2 font-semibold text-black hover:opacity-90"
          >
            Continue shopping
          </Link>

          <Link
            href="/orders"
            className="rounded-xl border border-white/20 px-4 py-2 hover:bg-white/10"
          >
            My orders
          </Link>
        </div>
      </div>
    </main>
  );
}
