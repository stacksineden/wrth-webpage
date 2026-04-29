import { Product } from "@/types/product";
import Link from "next/link";


interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="cursor-pointer group">
        <div className="bg-[#F5F2ED] p-6 rounded-xl">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-60 object-contain"
          />
        </div>

        <div className="mt-4">
          <h2 className="text-sm text-[#C8A97E] group-hover:underline">
            {product.name}
          </h2>
          <p className="text-white text-sm mt-1">${product.price}</p>
        </div>
      </div>
    </Link>
  );
}