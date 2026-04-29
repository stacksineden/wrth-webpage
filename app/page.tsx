import { products } from "@/data/products";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";


export default function Home() {
  return (
    <div className="bg-[#0D0D0D] min-h-screen text-white">
      <Navbar />

      <main className="px-6 py-10 max-w-6xl mx-auto">
        <h1 className="text-2xl mb-8 text-[#C8A97E]">New Arrivals</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}