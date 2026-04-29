import Navbar from "@/app/components/Navbar";
import { products } from "@/data/products";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((p) => p.id === slug);

  if (!product) return <div className="text-white p-10">Not found</div>;

  return (
    <div className="bg-[#0D0D0D] min-h-screen text-white">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
        
        <div className="bg-[#F5F2ED] p-8 rounded-xl">
          <img
            src={product.image}
            alt={product.name}
            className="w-full object-contain"
          />
        </div>

        <div>
          <h1 className="text-3xl text-[#C8A97E]">{product.name}</h1>
          <p className="mt-4 text-gray-300">{product.description}</p>

          <p className="mt-6 text-xl">${product.price}</p>

          <button className="mt-6 px-6 py-3 bg-[#C8A97E] text-black rounded-lg">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}