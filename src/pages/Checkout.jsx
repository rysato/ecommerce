import { useCart } from "../context/CartContextBase";
import { getProductById } from "../data/products";

export default function Checkout() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return alert("Seu carrinho está vazio!");
    alert("Pedido realizado com sucesso!");
    clearCart();
  };

  return (
    <div className="container">
      <h1>Resumo do Pedido</h1>
      <div style={{marginTop: "20px"}}>
        {cartItems.map(item => {
          const product = getProductById(item.id);
          if (!product) return null;
          return (
            <div key={item.id} className="checkout-item">
              <div>
                <h3>{product.name}</h3>
                <p>R$ {product.price.toFixed(2)} un.</p>
              </div>
              <div className="checkout-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="btn btn-secondary">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="btn btn-secondary">+</button>
                <button onClick={() => removeFromCart(item.id)} className="btn btn-primary" style={{backgroundColor: "#ef4444"}}>Remover</button>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{marginTop: "20px", textAlign: "right"}}>
        <h2>Total: R$ {getCartTotal().toFixed(2)}</h2>
        <button onClick={handlePlaceOrder} className="btn btn-primary" style={{marginTop: "10px"}}>Finalizar Compra</button>
      </div>
    </div>
  );
}