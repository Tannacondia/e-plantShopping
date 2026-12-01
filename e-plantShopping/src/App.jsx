import { useState } from "react";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import Navbar from "./Navbar";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");

  const browse = () => { setPage("products"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <div className="app-shell">
      {page === "home" && <><Navbar page={page} onNavigate={setPage} /><main>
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
        <ProductList showNavbar={false} showPageHeading={false} />
      </main></>}

      {page === "products" && <ProductList onNavigate={setPage} />}

      {page === "cart" && <CartItem onNavigate={setPage} />}
      <footer className="site-footer"><button className="brand footer-brand" onClick={() => setPage("home")}><span className="brand-mark">✳</span><span>paradise<span className="brand-light">nursery</span><small>GROW A LITTLE HAPPINESS</small></span></button><span>Un poquito de naturaleza, todos los días.</span><span>© 2025 Paradise Nursery</span></footer>
    </div>
  );
}
