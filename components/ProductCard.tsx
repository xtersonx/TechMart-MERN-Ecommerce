import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product._id}`}
      className="block rounded-xl border border-white/20 bg-white/5 p-4 transition hover:bg-white/10"
    >
      <div className="relative h-40 w-full overflow-hidden rounded-lg">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
      </div>

      <div className="mt-3 font-semibold">{product.name}</div>
      <div className="mt-1 text-sm text-white/60">{product.category}</div>

      <div className="mt-2 flex items-center justify-between">
        <div className="font-bold">${product.price}</div>
        <div className="text-sm text-white/70">Stock: {product.stock}</div>
      </div>
    </Link>
  );
}
