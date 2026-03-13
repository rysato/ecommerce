import { getProducts } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <div className="container">
      <h1>Nossos Produtos</h1>
      <div className="product-grid">
        {getProducts().map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}