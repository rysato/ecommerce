import { Link } from "react-router-dom";
import { useAuth } from "../context/auth";
import { useCart } from "../context/CartContextBase";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">ShopHub</Link>
      <div className="navbar-links">
        <Link to="/" className="navbar-link">Home</Link>
        <Link to="/checkout" className="navbar-link">Carrinho ({cartCount})</Link>
        {user ? (
          <>
            <span>Olá, {user.email}</span>
            <button onClick={logout} className="btn btn-secondary">Sair</button>
          </>
        ) : (
          <Link to="/auth" className="btn btn-primary">Login / Sign Up</Link>
        )}
      </div>
    </nav>
  );
}