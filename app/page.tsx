
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <h1>Welcome to ShipYard pro</h1>
        <p>Discover our latest collection of products.</p>
      </section>

      <section className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </section>
    </main>
  );
}
