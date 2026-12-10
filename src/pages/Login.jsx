import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState(false);

  const validarDatos = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Todos los campos son obligatorios.");
      setExito(false);
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      setExito(false);
      return;
    }

    setError("");
    setExito(true);
    setEmail("");
    setPassword("");
  };

  return (
    <main className="form-page container">
      <div className="form-container">
        <h2 className="text-center mb-4">Login</h2>

        {error ? <div className="alert alert-danger">{error}</div> : null}
        {exito ? <div className="alert alert-success">Inicio de sesion correcto.</div> : null}

        <form onSubmit={validarDatos}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </form>
      </div>
    </main>
  );
};

export default Login;
