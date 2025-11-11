import ItemCount from "./ItemCount";

function ItemDetail({ item }) {
  return (
    <div style={{ textAlign: "center", marginTop: "30px", padding: 20 }}>
      <h2>{item.name}</h2>
      <p style={{ maxWidth: 600, margin: '10px auto' }}>{item.description}</p>
      <p><strong>Precio: </strong>${item.price}</p>
      <ItemCount />
    </div>
  );
}

export default ItemDetail;
