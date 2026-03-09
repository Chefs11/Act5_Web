import { useNavigate } from "react-router-dom";
import { Container, Typography, Box } from '@mui/material';
import Button from "../components/Button";

// Página 404 - No encontrada
function NotFound() {
    const navigate = useNavigate();

    return (
        <Container maxWidth="md" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" component="h1" gutterBottom>
                    404
                </Typography>
                <Typography variant="h5" sx={{ mb: 3 }}>
                    Página no disponible
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/")}
                >
                    Regresar al Inicio
                </Button>
            </Box>
        </Container>
    );
}

export default NotFound;
