
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="product-image">
        {product.image}
      </div>

      <div className="product-info">
        <span className="category">{product.category}</span>

        <h2>{product.name}</h2>

        <p className="price">₹{product.price}</p>

        <Link href={`/products/${product.id}`} className="view-button">
          View Details
        </Link>
      </div>
    </div>
  );
}
