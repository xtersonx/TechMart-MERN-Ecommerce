"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          TechMart
        </Link>

        <div className="flex items-center gap-4">
          

          <Link href="/" className="text-sm hover:opacity-80">
            Home
          </Link>

          <Link href="/cart" className="text-sm hover:opacity-80">
            Cart {mounted && totalItems > 0 ? `(${totalItems})` : ""}
          </Link>

          {
        }
          {!mounted ? (
  <div className="h-9 w-40 rounded-xl bg-white/5 border border-white/10" />
) : !user ? (
  <>
    <Link href="/login" className="text-sm hover:opacity-80">
      Login
    </Link>
    <Link
      href="/register"
      className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-black hover:opacity-90"
    >
      Register
    </Link>
  </>
) : (
  <>
    {user.isAdmin && (
      <Link href="/admin/products" className="text-sm hover:opacity-80">
        Admin
      </Link>
    )}

    <span className="text-sm text-white/70">
      Hi, {user.name.split(" ")[0]}
    </span>

    <button
      onClick={logout}
      className="rounded-xl border border-white/20 px-3 py-2 text-sm hover:bg-white/10"
    >
      Logout
    </button>
  </>
)}

        </div>
      </nav>
    </header>
  );
}
