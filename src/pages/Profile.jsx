import { Container } from "react-bootstrap";

const Profile = () => {
    return (
        <Container className="text-center py-5">
            <h1 className="mb-4">Mi perfil</h1>
            <p>Email: usuario@correo.com</p>
            <button className="btn btn-dark" type="button">
                Cerrar sesión
            </button>
        </Container>
    );
};

export default Profile;