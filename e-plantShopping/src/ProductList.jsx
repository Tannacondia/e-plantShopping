const products = [
  { id: "monstera", name: "Monstera deliciosa", common: "Costilla de Adán", price: 34, category: "Favoritas de interior", tag: "FÁCIL DE CUIDAR", tone: "sage", image: "photo-1614594975525-e45190c55d0b", description: "Hojas icónicas y exuberantes que transforman cualquier espacio." },
  { id: "pothos", name: "Pothos dorado", common: "Epipremnum aureum", price: 22, category: "Favoritas de interior", tag: "RESISTENTE", tone: "olive", image: "photo-1497250681960-ef046c08a56e", description: "Una cascada de hojas verdes, perfecta para estantes y rincones." },
  { id: "fiddle", name: "Ficus lyrata", common: "Ficus hoja de violín", price: 48, category: "Favoritas de interior", tag: "GRAN FORMATO", tone: "terra", image: "photo-1501004318641-b39e6451bec6", description: "Hojas grandes y escultóricas para un rincón con carácter." },
  { id: "snake", name: "Sansevieria", common: "Lengua de suegra", price: 28, category: "Favoritas de interior", tag: "POCA LUZ", tone: "sand", image: "photo-1509423350716-97f9360b4e09", description: "Elegante, arquitectónica y feliz incluso con pocos cuidados." },
  { id: "rosemary", name: "Romero", common: "Salvia rosmarinus", price: 16, category: "Aromáticas & medicinales", tag: "AROMÁTICA", tone: "sage", image: "photo-1591857177580-dc82b9ac4e1e", description: "Fragante y versátil: un toque mediterráneo para tu cocina." },
  { id: "lavender", name: "Lavanda", common: "Lavandula angustifolia", price: 19, category: "Aromáticas & medicinales", tag: "CALMA NATURAL", tone: "lilac", image: "photo-1499002238440-d264edd596ec", description: "Aroma relajante y flores delicadas para alegrar tu día." },
  { id: "aloe", name: "Aloe vera", common: "Aloe barbadensis", price: 18, category: "Aromáticas & medicinales", tag: "MUY RESISTENTE", tone: "sand", image: "photo-1509423350716-97f9360b4e09", description: "Una suculenta generosa, fácil de cuidar y llena de vida." },
  { id: "mint", name: "Menta fresca", common: "Mentha spicata", price: 14, category: "Aromáticas & medicinales", tag: "AROMÁTICA", tone: "olive", image: "photo-1628557044797-f21a177c37ec", description: "Hojas frescas para infusiones, cócteles y recetas caseras." },
  { id: "calathea", name: "Calathea orbifolia", common: "Calathea orbifolia", price: 39, category: "Pet friendly", tag: "SEGURA PARA MASCOTAS", tone: "sage", image: "photo-1597055181300-a8d7a35c6a6e", description: "Hojas redondas con vetas plateadas para un ambiente sereno." },
  { id: "pilea", name: "Pilea peperomioides", common: "Planta china del dinero", price: 26, category: "Pet friendly", tag: "FÁCIL DE CUIDAR", tone: "olive", image: "photo-1509423350716-97f9360b4e09", description: "Una silueta alegre y compacta que ilumina escritorios y repisas." },
];

function PlantCard({ plant, onAdd }) {
  return <article className="plant-card">
    <div className={`plant-photo ${plant.tone}`}><img src={`https://images.unsplash.com/${plant.image}?auto=format&fit=crop&w=760&q=82`} alt={plant.common} loading="lazy" /><span className="plant-tag">{plant.tag}</span><span className="plant-spark">✳</span></div>
    <div className="plant-info"><span className="plant-category">{plant.category}</span><h3>{plant.name}</h3><p className="plant-common">{plant.common}</p><p className="plant-description">{plant.description}</p><div className="plant-buy"><strong>${plant.price.toFixed(2)}</strong><button onClick={() => onAdd(plant)} aria-label={`Agregar ${plant.name} al carrito`}>Agregar <span>＋</span></button></div></div>
  </article>;
}

export default function ProductList({ onAdd }) {
  const categories = ["Favoritas de interior", "Aromáticas & medicinales", "Pet friendly"];
  return <div className="product-sections" id="coleccion">{categories.map((category, index) => <section className="product-section" key={category}>
    <div className="section-heading"><div><span className="eyebrow">{["VERDE PARA CUALQUIER RINCÓN", "CRECEN Y PERFUMAN", "VERDE PARA COMPARTIR"][index]}</span><h2>{category}<span className="section-dot">.</span></h2></div><span className="section-count">0{index + 1} / 03</span></div>
    <div className="product-grid">{products.filter((plant) => plant.category === category).map((plant) => <PlantCard key={plant.id} plant={plant} onAdd={onAdd} />)}</div>
  </section>)}</div>;
}
