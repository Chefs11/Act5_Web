import { useNavigate } from "react-router-dom";
import { Container, Typography, Box } from '@mui/material';
import Button from "../components/Button";
import { useAuth } from "../security/authContext";

// Página del panel de control
function Panel() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    return (
        <Container maxWidth="md" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" component="h1" gutterBottom>
                    Panel de Control
                </Typography>
                <Typography variant="body1" sx={{ mb: 3 }}>
                    Acceso autorizado al sistema de gestión
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Button
                        variant="contained"
                        onClick={() => navigate("/accounts/list")}
                    >
                        Administrar Miembros
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={logout}
                    >
                        Cerrar Sesión
                    </Button>
                </Box>
            </Box>
        </Container>
    );
}

export default Panel;
