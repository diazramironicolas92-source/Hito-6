import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CardPizza = ({ id, nombre, precio, ingredientes, img, desc }) => {
  const { agregarAlCarrito } = useContext(CartContext);

  const agregarPizza = () => {
    agregarAlCarrito({
      id,
      name: nombre,
      price: precio,
      ingredients: ingredientes,
      img,
      desc,
    });
  };

  return (
    <div className="card pizza-card h-100 shadow-sm">
      <img
        src={img}
        className="card-img-top pizza-img"
        alt={`Pizza ${nombre}`}
      />

      <div className="card-body text-center">
        <h2 className="card-title h5">
          Pizza {nombre}
        </h2>

        <p>{desc}</p>

        <hr />

        <p className="text-secondary mb-2">Ingredientes:</p>
        <ul className="pizza-ingredients text-start">
          {ingredientes.map((ingrediente) => (
            <li key={ingrediente}>{ingrediente}</li>
          ))}
        </ul>

        <hr />

        <h3 className="h5">
          Precio: ${precio.toLocaleString("es-AR")}
        </h3>

        <button
          className="btn btn-dark w-100"
          type="button"
          onClick={agregarPizza}
        >
          Añadir 🛒
        </button>
      </div>
    </div>
  );
};

export default CardPizza;