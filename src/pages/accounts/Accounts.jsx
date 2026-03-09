import { Outlet } from "react-router-dom";
import { Container, Typography, Box } from '@mui/material';
import Button from "../../components/Button";
import { useAuth } from "../../security/authContext";

// Contenedor principal para la gestión de miembros
function Accounts() {
    const { logout } = useAuth();

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" component="h1">
                    Administración de Miembros
                </Typography>
                <Button
                    variant="outlined"
                    color="error"
                    onClick={logout}
                >
                    Cerrar Sesión
                </Button>
            </Box>
            <Box>
                <Outlet />
            </Box>
        </Container>
    );
}

export default Accounts;
