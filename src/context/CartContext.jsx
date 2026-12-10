import { createContext, useState } from "react";
import { pizzaCart } from "../pizzas";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [carrito, setCarrito] = useState(pizzaCart);

  const agregarAlCarrito = (pizza) => {
    setCarrito((carritoActual) => {
      const pizzaExistente = carritoActual.find(
        (pizzaCarrito) => pizzaCarrito.id === pizza.id
      );

      if (pizzaExistente) {
        return carritoActual.map((pizzaCarrito) =>
          pizzaCarrito.id === pizza.id
            ? { ...pizzaCarrito, count: pizzaCarrito.count + 1 }
            : pizzaCarrito
        );
      }

      return [...carritoActual, { ...pizza, count: 1 }];
    });
  };

  const disminuirCantidad = (pizzaId) => {
    setCarrito((carritoActual) =>
      carritoActual
        .map((pizza) =>
          pizza.id === pizzaId
            ? { ...pizza, count: pizza.count - 1 }
            : pizza
        )
        .filter((pizza) => pizza.count > 0)
    );
  };

  const total = carrito.reduce(
    (acumulador, pizza) => acumulador + pizza.price * pizza.count,
    0
  );

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        disminuirCantidad,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;