import { useDispatch, useSelector } from "react-redux";
import { decrementQuantity, incrementQuantity, removeFromCart } from "./CartSlice";
import Navbar from "./Navbar";

const money = (amount) => `$${amount.toFixed(2)}`;

function CartProductRow({ item, dispatch }) {
  const subtotal = item.price * item.quantity;

  return (
    <article className="cart-item">
      <img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=240&q=78`} alt={item.common || item.name} />
      <div className="cart-product">
        <span className="plant-category">{item.category}</span>
        <h3>{item.name}</h3>
        <p>{item.common || item.description}</p>
        <button className="remove-item" type="button" onClick={() => dispatch(removeFromCart(item.id))}>Eliminar</button>
      </div>
      <div className="cart-quantity">
        <span className="unit-price">{money(item.price)} <small>/ unidad</small></span>
        <div className="quantity-control">
          <button type="button" onClick={() => dispatch(decrementQuantity(item.id))} aria-label={`Disminuir cantidad de ${item.name}`}>−</button>
          <span aria-label={`Cantidad: ${item.quantity}`}>{item.quantity}</span>
          <button type="button" onClick={() => dispatch(incrementQuantity(item.id))} aria-label={`Aumentar cantidad de ${item.name}`}>＋</button>
        </div>
      </div>
      <strong className="item-total" aria-label={`Subtotal ${money(subtotal)}`}>{money(subtotal)}</strong>
    </article>
  );
}

export default function CartItem({ onNavigate = () => {} }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const continueShopping = () => {
    onNavigate("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return <>
    <Navbar page="cart" onNavigate={onNavigate} />
    <main className="cart-page">
      <div className="cart-heading">
        <div>
          <span className="eyebrow"><i /> TU SELECCIÓN</span>
          <h1>Tu carrito<span className="cart-heading-count"> ({count})</span></h1>
        </div>
        <button className="text-link" type="button" onClick={continueShopping}>← Continue Shopping</button>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-icon">✳</span>
          <h2>Tu rincón verde empieza aquí.</h2>
          <p>Aún no tienes plantas en el carrito.</p>
          <button className="button button-dark" type="button" onClick={continueShopping}>Explorar plantas <span>↗</span></button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">{cart.map((item) => <CartProductRow key={item.id} item={item} dispatch={dispatch} />)}</div>
          <aside className="order-summary">
            <span className="eyebrow">RESUMEN DEL PEDIDO</span>
            <div className="summary-line"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="summary-line muted"><span>Envío</span><span>Gratis</span></div>
            <div className="summary-total"><span>Total</span><strong>{money(subtotal)}</strong></div>
            <button className="button button-dark checkout" type="button" onClick={() => window.alert("¡Gracias por elegir Paradise Nursery! El pago estará disponible muy pronto.")}>Checkout <span>↗</span></button>
            <p className="secure-note">✳ Pago seguro · Envío gratis en todos los pedidos</p>
          </aside>
        </div>
      )}
    </main>
  </>;
}
