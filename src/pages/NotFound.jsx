import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <Container className="text-center py-5">
            <h1 className="mb-3">La página que buscas no existe.</h1>
            <p>Revisa la dirección o vuelve al inicio.</p>
            <Link to="/" className="btn btn-dark">
                Volver al inicio
            </Link>
        </Container>
    );
};

export default NotFound;