import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { itemId } = useParams();

  useEffect(() => {
    setLoading(true);
    getProductById(itemId).then((res) => setProduct(res)).finally(() => setLoading(false));
  }, [itemId]);

  return (
    <div>
      {loading ? <p style={{ textAlign: "center", marginTop: 30 }}>Cargando...</p> : (product ? <ItemDetail item={product} /> : <p style={{ textAlign: "center", marginTop: 30 }}>Producto no encontrado</p>)}
    </div>
  );
}

export default ItemDetailContainer;
