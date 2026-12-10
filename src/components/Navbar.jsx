import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { total } = useContext(CartContext);

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand text-decoration-none">
          Pizzeria Mamma Mia!
        </Link>

        <div className="d-flex gap-2 flex-wrap">
          <Link to="/" className="btn btn-outline-light btn-sm">
            🏠 Home
          </Link>

          <Link to="/register" className="btn btn-outline-light btn-sm">
            📝 Register
          </Link>

          <Link to="/login" className="btn btn-outline-light btn-sm">
            🔐 Login
          </Link>

          <Link to="/profile" className="btn btn-outline-light btn-sm">
            👤 Perfil
          </Link>

          <Link to="/404" className="btn btn-outline-light btn-sm">
            404
          </Link>

          <Link to="/cart" className="btn btn-info btn-sm">
            🛒 Total: ${total.toLocaleString("es-AR")}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;