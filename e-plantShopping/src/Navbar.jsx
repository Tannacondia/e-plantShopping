import { useSelector } from "react-redux";

export default function Navbar({ page, onNavigate }) {
  const cart = useSelector((state) => state.cart.items);
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  const navigate = (event, destination) => {
    event.preventDefault();
    onNavigate(destination);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={(event) => navigate(event, "home")} aria-label="Paradise Nursery: inicio">
        <span className="brand-mark">✳</span><span>paradise<span className="brand-light">nursery</span><small>GROW A LITTLE HAPPINESS</small></span>
      </a>
      <nav aria-label="Navegación principal">
        <a className={page === "home" ? "nav-link active" : "nav-link"} href="#home" onClick={(event) => navigate(event, "home")} aria-current={page === "home" ? "page" : undefined}>Home</a>
        <a className={page === "products" ? "nav-link active" : "nav-link"} href="#plants" onClick={(event) => navigate(event, "products")} aria-current={page === "products" ? "page" : undefined}>Plants</a>
        <a className={page === "cart" ? "nav-link active cart-nav" : "nav-link cart-nav"} href="#cart" onClick={(event) => navigate(event, "cart")} aria-current={page === "cart" ? "page" : undefined} aria-label={`Cart, ${count} unidades`}>
          <span className="bag-icon" aria-hidden="true">♧</span> Cart <span className="cart-count" aria-live="polite">{count}</span>
        </a>
      </nav>
    </header>
  );
}
