import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { getProductById } from "../data/products";
import { useCart } from "../context/CartContextBase";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = getProductById(id);

  useEffect(() => {
    if (!product) navigate("/");
  }, [product, navigate]);

  if (!product) return <h2>Carregando...</h2>;

  return (
    <div className="container" style={{display: "flex", gap: "30px", marginTop: "40px"}}>
      <img src={product.image} alt={product.name} style={{maxWidth: "400px", borderRadius: "8px"}} />
      <div>
        <h1>{product.name}</h1>
        <h2 style={{color: "#3b82f6", margin: "10px 0"}}>R$ {product.price.toFixed(2)}</h2>
        <p style={{marginBottom: "20px"}}>{product.description}</p>
        <button onClick={() => addToCart(product.id)} className="btn btn-primary">Adicionar ao Carrinho</button>
      </div>
    </div>
  );
}