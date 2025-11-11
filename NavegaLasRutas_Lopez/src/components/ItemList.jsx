import Item from "./Item";

function ItemList({ products }) {
  if (!products || products.length === 0) {
    return <p style={{ textAlign: "center", marginTop: 20 }}>No hay productos para mostrar.</p>;
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px", margin: "20px" }}>
      {products.map((prod) => (
        <Item key={prod.id} item={prod} />
      ))}
    </div>
  );
}

export default ItemList;
