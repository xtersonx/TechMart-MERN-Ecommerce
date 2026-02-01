import Image from "next/image";
import { apiGet } from "@/lib/api";
import type { Product } from "@/types/product";
import AddToCartButton from "@/components/AddtoCartButton";

type PageProps = {
  params: { id: string } | Promise<{ id: string }>;
};

export default async function ProductDetailsPage({ params }: PageProps) {
  const resolvedParams = await Promise.resolve(params);
  const id = resolvedParams.id;

  const product = await apiGet<Product>(`/api/products/${id}`);

  return (
    <main className="p-6">
      <div className="mx-auto max-w-4xl grid gap-6 md:grid-cols-2">
        <div className="relative h-80 w-full overflow-hidden rounded-xl border border-white/20">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-2 text-white/70">{product.description}</p>

          <div className="mt-4 text-sm text-white/60">
            Category: {product.category}
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="text-2xl font-bold">${product.price}</div>
            <div className="text-white/70">Stock: {product.stock}</div>
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </main>
  );
}
