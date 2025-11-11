import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../data/products";
import ItemList from "./ItemList";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    getProducts().then((res) => {
      if (categoryId) {
        setItems(res.filter((p) => p.category === categoryId));
      } else {
        setItems(res);
      }
    }).finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: 18 }}>
        {categoryId ? `Categoría: ${categoryId}` : "Catálogo de Productos"}
      </h2>
      {loading ? <p style={{ textAlign: "center" }}>Cargando productos...</p> : <ItemList products={items} />}
    </div>
  );
}

export default ItemListContainer;
