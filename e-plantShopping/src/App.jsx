import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import "./App.css";

const money = (amount) => `$${amount.toFixed(2)}`;

export default function App() {
  const [page, setPage] = useState("home");
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const browse = () => { setPage("products"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <div className="app-shell">
      <header className="site-header">
        <button className="brand" onClick={() => setPage("home")} aria-label="Paradise Nursery: inicio">
          <span className="brand-mark">✳</span><span>paradise<span className="brand-light">nursery</span><small>GROW A LITTLE HAPPINESS</small></span>
        </button>
        <nav aria-label="Navegación principal">
          <button className={page === "home" ? "nav-link active" : "nav-link"} onClick={() => setPage("home")}>Home</button>
          <button className={page === "products" ? "nav-link active" : "nav-link"} onClick={browse}>Plants</button>
          <button className={page === "cart" ? "nav-link active cart-nav" : "nav-link cart-nav"} onClick={() => setPage("cart")}>
            <span className="bag-icon">♧</span> Cart <span className="cart-count">{count}</span>
          </button>
        </nav>
      </header>

      {page === "home" && <main>
        <section className="hero">
          <div className="hero-content"><span className="eyebrow"><i /> UN POCO DE VERDE, MUCHA ALEGRÍA</span>
            <h1>Haz espacio para<br />algo <em>extraordinario.</em></h1>
            <p>Plantas con personalidad para convertir cualquier rincón en tu lugar favorito.</p>
            <button className="button button-dark" onClick={browse}>Get Started <span>↗</span></button>
            <div className="hero-note"><span>✳</span> Cultivadas con cariño. Enviadas a tu puerta.</div>
          </div>
          <div className="hero-image" role="img" aria-label="Plantas de interior iluminadas por el sol"><div className="image-caption">un hogar más vivo <span>✳</span></div></div>
          <div className="hero-index">01 <span /> 03</div>
        </section>
        <AboutUs />
        <section className="home-collections"><div><span className="eyebrow">TU PRÓXIMA PLANTA FAVORITA</span><h2>Pequeños cambios,<br /><em>grandes raíces.</em></h2></div><button className="text-link" onClick={browse}>Ver toda la colección <span>↗</span></button></section>
        <ProductList onAdd={(product) => dispatch(addToCart(product))} />
      </main>}

      {page === "products" && <main className="catalog-page">
        <div className="page-heading"><span className="eyebrow"><i /> NUESTRA COLECCIÓN</span><h1>Encuentra tu <em>verde.</em></h1><p>Una planta para cada espacio, cada ritmo y cada persona.</p></div>
        <ProductList onAdd={(product) => dispatch(addToCart(product))} />
      </main>}

      {page === "cart" && <main className="cart-page">
        <div className="cart-heading"><div><span className="eyebrow"><i /> TU SELECCIÓN</span><h1>Tu carrito<span className="cart-heading-count"> ({count})</span></h1></div><button className="text-link" onClick={browse}>← Continue Shopping</button></div>
        {cart.length === 0 ? <div className="empty-cart"><span className="empty-icon">✳</span><h2>Tu rincón verde empieza aquí.</h2><p>Aún no tienes plantas en el carrito.</p><button className="button button-dark" onClick={browse}>Explorar plantas <span>↗</span></button></div> :
          <div className="cart-layout"><div className="cart-items">{cart.map((item) => <CartItem key={item.id} item={item} />)}</div>
            <aside className="order-summary"><span className="eyebrow">RESUMEN DEL PEDIDO</span><div className="summary-line"><span>Subtotal</span><span>{money(total)}</span></div><div className="summary-line muted"><span>Envío</span><span>Gratis</span></div><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div><button className="button button-dark checkout" onClick={() => window.alert("¡Gracias por elegir Paradise Nursery! El pago estará disponible muy pronto.")}>Checkout <span>↗</span></button><p className="secure-note">✳ Pago seguro · Envío gratis en todos los pedidos</p></aside>
          </div>}
      </main>}
      <footer className="site-footer"><button className="brand footer-brand" onClick={() => setPage("home")}><span className="brand-mark">✳</span><span>paradise<span className="brand-light">nursery</span><small>GROW A LITTLE HAPPINESS</small></span></button><span>Un poquito de naturaleza, todos los días.</span><span>© 2025 Paradise Nursery</span></footer>
    </div>
  );
}
