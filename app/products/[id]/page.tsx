
import { getProduct, products } from "../../data/products";
import { notFound } from "next/navigation";
import Link from "next/link";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetails({
  params,
}: ProductPageProps) {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-container">
      <Link href="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="detail-card">
        <div className="detail-image">
          {product.image}
        </div>

        <div className="detail-info">
          <span className="category">{product.category}</span>

          <h1>{product.name}</h1>

          <p className="detail-price">₹{product.price}</p>

          <p>{product.description}</p>

          <p>Available Stock: {product.stock}</p>
        </div>
      </div>
    </main>
  );
}
