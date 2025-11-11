import { useState } from "react";

function ItemCount() {
  const [count, setCount] = useState(1);

  return (
    <div style={{ marginTop: 12 }}>
      <button onClick={() => setCount(count > 1 ? count - 1 : 1)}>-</button>
      <span style={{ margin: "0 12px" }}>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
      <br />
      <button style={{ marginTop: "12px" }}>Agregar al carrito</button>
    </div>
  );
}

export default ItemCount;
