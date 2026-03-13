import { Link } from "react-router-dom";
import { useCart } from "../context/CartContextBase";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>R$ {product.price.toFixed(2)}</p>
      <div className="product-card-actions">
        <Link to={`/products/${product.id}`} className="btn btn-secondary">Detalhes</Link>
        <button onClick={() => addToCart(product.id)} className="btn btn-primary">Add ao Carrinho</button>
      </div>
    </div>
  );
}