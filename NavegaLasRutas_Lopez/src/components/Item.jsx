import { Link } from "react-router-dom";

function Item({ item }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "10px", width: "220px", textAlign: "center", background: '#fff' }}>
      <h3 style={{ marginBottom: 6 }}>{item.name}</h3>
      <p style={{ margin: '6px 0' }}>${item.price}</p>
      <Link to={`/item/${item.id}`}>Ver detalle</Link>
    </div>
  );
}

export default Item;
