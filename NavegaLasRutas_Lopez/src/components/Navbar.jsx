import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", justifyContent: "space-around", padding: "12px 20px", backgroundColor: "#e9eef6" }}>
      <Link to="/">Inicio</Link>
      <Link to="/category/remeras">Remeras</Link>
      <Link to="/category/pantalones">Pantalones</Link>
      <Link to="/category/zapatillas">Zapatillas</Link>
    </nav>
  );
}

export default Navbar;
