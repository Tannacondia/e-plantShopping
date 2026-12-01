import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import Navbar from "./Navbar";

const products = [
  { id: "monstera", name: "Monstera deliciosa", common: "Costilla de Adán", price: 34, category: "Favoritas de interior", tag: "FÁCIL DE CUIDAR", tone: "sage", image: "photo-1614594975525-e45190c55d0b", description: "Hojas icónicas y exuberantes que transforman cualquier espacio." },
  { id: "pothos", name: "Pothos dorado", common: "Epipremnum aureum", price: 22, category: "Favoritas de interior", tag: "RESISTENTE", tone: "olive", image: "photo-1497250681960-ef046c08a56e", description: "Una cascada de hojas verdes, perfecta para estantes y rincones." },
  { id: "fiddle", name: "Ficus lyrata", common: "Ficus hoja de violín", price: 48, category: "Favoritas de interior", tag: "GRAN FORMATO", tone: "terra", image: "photo-1501004318641-b39e6451bec6", description: "Hojas grandes y escultóricas para un rincón con carácter." },
  { id: "snake", name: "Sansevieria", common: "Lengua de suegra", price: 28, category: "Favoritas de interior", tag: "POCA LUZ", tone: "sand", image: "photo-1509423350716-97f9360b4e09", description: "Elegante, arquitectónica y feliz incluso con pocos cuidados." },
  { id: "zz-plant", name: "Zamioculca", common: "Planta ZZ", price: 32, category: "Favoritas de interior", tag: "MUY RESISTENTE", tone: "olive", image: "photo-1485955900006-10f4d324d411", description: "Hojas brillantes y cuidados sencillos para cualquier rincón." },
  { id: "peace-lily", name: "Lirio de paz", common: "Spathiphyllum", price: 29, category: "Favoritas de interior", tag: "FLORACIÓN ELEGANTE", tone: "sage", image: "photo-1497250681960-ef046c08a56e", description: "Flores blancas y hojas verdes para dar calma al ambiente." },
  { id: "spider-plant", name: "Cinta", common: "Chlorophytum comosum", price: 21, category: "Favoritas de interior", tag: "FÁCIL DE CUIDAR", tone: "sand", image: "photo-1501004318641-b39e6451bec6", description: "Una planta alegre que crece bien en macetas colgantes." },
  { id: "rubber-plant", name: "Ficus elastica", common: "Árbol del caucho", price: 37, category: "Favoritas de interior", tag: "HOJAS BRILLANTES", tone: "terra", image: "photo-1509423350716-97f9360b4e09", description: "Hojas grandes y lustrosas para un punto focal natural." },
  { id: "rosemary", name: "Romero", common: "Salvia rosmarinus", price: 16, category: "Aromáticas & medicinales", tag: "AROMÁTICA", tone: "sage", image: "photo-1591857177580-dc82b9ac4e1e", description: "Fragante y versátil: un toque mediterráneo para tu cocina." },
  { id: "lavender", name: "Lavanda", common: "Lavandula angustifolia", price: 19, category: "Aromáticas & medicinales", tag: "CALMA NATURAL", tone: "lilac", image: "photo-1499002238440-d264edd596ec", description: "Aroma relajante y flores delicadas para alegrar tu día." },
  { id: "aloe", name: "Aloe vera", common: "Aloe barbadensis", price: 18, category: "Aromáticas & medicinales", tag: "MUY RESISTENTE", tone: "sand", image: "photo-1509423350716-97f9360b4e09", description: "Una suculenta generosa, fácil de cuidar y llena de vida." },
  { id: "mint", name: "Menta fresca", common: "Mentha spicata", price: 14, category: "Aromáticas & medicinales", tag: "AROMÁTICA", tone: "olive", image: "photo-1628557044797-f21a177c37ec", description: "Hojas frescas para infusiones, cócteles y recetas caseras." },
  { id: "basil", name: "Albahaca", common: "Ocimum basilicum", price: 15, category: "Aromáticas & medicinales", tag: "AROMÁTICA", tone: "sage", image: "photo-1618164436241-4473940d1f5c", description: "Hojas fragantes recién cortadas para tus platos favoritos." },
  { id: "thyme", name: "Tomillo", common: "Thymus vulgaris", price: 13, category: "Aromáticas & medicinales", tag: "SOL MEDITERRÁNEO", tone: "olive", image: "photo-1466692476868-aef1dfb1e735", description: "Una hierba compacta y aromática para cultivar en casa." },
  { id: "oregano", name: "Orégano", common: "Origanum vulgare", price: 12, category: "Aromáticas & medicinales", tag: "CLÁSICO DE COCINA", tone: "sand", image: "photo-1494526585095-c41746248156", description: "Aroma intenso y hojas listas para acompañar tus recetas." },
  { id: "sage", name: "Salvia", common: "Salvia officinalis", price: 17, category: "Aromáticas & medicinales", tag: "AROMÁTICA", tone: "terra", image: "photo-1499002238440-d264edd596ec", description: "Hojas suaves y perfumadas para una pequeña huerta interior." },
  { id: "calathea", name: "Calathea orbifolia", common: "Calathea orbifolia", price: 39, category: "Pet friendly", tag: "SEGURA PARA MASCOTAS", tone: "sage", image: "photo-1597055181300-a8d7a35c6a6e", description: "Hojas redondas con vetas plateadas para un ambiente sereno." },
  { id: "pilea", name: "Pilea peperomioides", common: "Planta china del dinero", price: 26, category: "Pet friendly", tag: "FÁCIL DE CUIDAR", tone: "olive", image: "photo-1509423350716-97f9360b4e09", description: "Una silueta alegre y compacta que ilumina escritorios y repisas." },
  { id: "boston-fern", name: "Helecho de Boston", common: "Nephrolepis exaltata", price: 31, category: "Pet friendly", tag: "SEGURA PARA MASCOTAS", tone: "sage", image: "photo-1518531933037-91b2f5f229cc", description: "Frondas abundantes y suaves para llenar de verde tu hogar." },
  { id: "parlor-palm", name: "Palmera de salón", common: "Chamaedorea elegans", price: 35, category: "Pet friendly", tag: "APTA PARA MASCOTAS", tone: "olive", image: "photo-1512428813834-c702c7702b78", description: "Una palmera compacta que aporta un aire tropical y tranquilo." },
  { id: "prayer-plant", name: "Maranta", common: "Maranta leuconeura", price: 33, category: "Pet friendly", tag: "SEGURA PARA MASCOTAS", tone: "terra", image: "photo-1509423350716-97f9360b4e09", description: "Hojas decorativas con dibujos únicos, ideal para interiores." },
  { id: "areca-palm", name: "Palma areca", common: "Dypsis lutescens", price: 42, category: "Pet friendly", tag: "APTA PARA MASCOTAS", tone: "sand", image: "photo-1494438639946-1ebd1d20bf85", description: "Frondas ligeras que crean una sensación fresca y tropical." },
];

function PlantCard({ plant, dispatch, added }) {
  return <article className="plant-card">
    <div className={`plant-photo ${plant.tone}`}><img src={`https://images.unsplash.com/${plant.image}?auto=format&fit=crop&w=760&q=82`} alt={plant.common} loading="lazy" /><span className="plant-tag">{plant.tag}</span><span className="plant-spark">✳</span></div>
    <div className="plant-info"><span className="plant-category">{plant.category}</span><h3>{plant.name}</h3><p className="plant-common">{plant.common}</p><p className="plant-description">{plant.description}</p><div className="plant-buy"><strong>${plant.price.toFixed(2)}</strong><button type="button" onClick={() => dispatch(addItem(plant))} disabled={added} aria-label={added ? `${plant.name} agregado al carrito` : `Agregar ${plant.name} al carrito`}>{added ? "Added to Cart" : "Add to Cart"}{!added && <span>＋</span>}</button></div></div>
  </article>;
}

export default function ProductList({ showNavbar = true, showPageHeading = true, onNavigate = () => {} }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartIds = new Set(cartItems.map((item) => item.id));
  const categories = ["Favoritas de interior", "Aromáticas & medicinales", "Pet friendly"];
  const productSections = <div className="product-sections" id="coleccion">{categories.map((category, index) => <section className="product-section" key={category}>
    <div className="section-heading"><div><span className="eyebrow">{["VERDE PARA CUALQUIER RINCÓN", "CRECEN Y PERFUMAN", "VERDE PARA COMPARTIR"][index]}</span><h2>{category}<span className="section-dot">.</span></h2></div><span className="section-count">0{index + 1} / 03</span></div>
    <div className="product-grid">{products.filter((plant) => plant.category === category).map((plant) => <PlantCard key={plant.id} plant={plant} dispatch={dispatch} added={cartIds.has(plant.id)} />)}</div>
  </section>)}</div>;

  if (!showNavbar && !showPageHeading) return productSections;

  return <>
    {showNavbar && <Navbar page="products" onNavigate={onNavigate} />}
    <main className="catalog-page">
      {showPageHeading && <div className="page-heading"><span className="eyebrow"><i /> NUESTRA COLECCIÓN</span><h1>Encuentra tu <em>verde.</em></h1><p>Una planta para cada espacio, cada ritmo y cada persona.</p></div>}
      {productSections}
    </main>
  </>;
}
