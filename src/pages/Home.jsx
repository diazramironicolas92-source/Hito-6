import { useEffect, useState } from "react";
import Header from "../components/Header";
import CardPizza from "../components/CardPizza";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const consultarPizzas = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/pizzas");

      if (!response.ok) {
        throw new Error("Error al consultar las pizzas.");
      }

      const data = await response.json();
      setPizzas(data);
    } catch (error) {
      console.error("Error al consultar las pizzas:", error);
      setError("No se pudieron cargar las pizzas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    consultarPizzas();
  }, []);

  return (
    <>
      <Header />

      <main className="container my-4">
        {loading ? (
          <p className="text-center">Cargando pizzas...</p>
        ) : error ? (
          <p className="text-center">{error}</p>
        ) : (
          <div className="row g-4">
            {pizzas.map((pizza) => (
              <div className="col-12 col-md-4" key={pizza.id}>
                <CardPizza
                  id={pizza.id}
                  nombre={pizza.name}
                  precio={pizza.price}
                  ingredientes={pizza.ingredients}
                  img={pizza.img}
                  desc={pizza.desc}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
};

export default Home;