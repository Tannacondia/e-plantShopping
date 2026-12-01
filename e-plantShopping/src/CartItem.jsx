import { useDispatch } from "react-redux";
import { decrementQuantity, incrementQuantity, removeFromCart } from "./CartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  return <article className="cart-item">
    <img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=240&q=78`} alt={item.common} />
    <div className="cart-product"><span className="plant-category">{item.category}</span><h3>{item.name}</h3><p>{item.common}</p><button className="remove-item" onClick={() => dispatch(removeFromCart(item.id))}>Eliminar</button></div>
    <div className="cart-quantity"><span className="unit-price">${item.price.toFixed(2)} <small>/ unidad</small></span><div className="quantity-control"><button onClick={() => dispatch(decrementQuantity(item.id))} aria-label={`Disminuir cantidad de ${item.name}`}>−</button><span>{item.quantity}</span><button onClick={() => dispatch(incrementQuantity(item.id))} aria-label={`Aumentar cantidad de ${item.name}`}>＋</button></div></div>
    <strong className="item-total">${(item.price * item.quantity).toFixed(2)}</strong>
  </article>;
}
