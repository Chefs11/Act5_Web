import { Container, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

// Página inicial de bienvenida
function Welcome() {
    const navigate = useNavigate();

    return (
        <Container maxWidth="md" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" component="h1" gutterBottom>
                    Sistema de Control de Miembros
                </Typography>
                <Typography variant="body1" sx={{ mb: 3 }}>
                    Plataforma segura para administración de miembros. Acceda con sus credenciales.
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/access")}
                >
                    Ir a Acceso
                </Button>
            </Box>
        </Container>
    );
}

export default Welcome;
