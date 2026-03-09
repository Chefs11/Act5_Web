import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Box, Typography } from '@mui/material';
import Button from "../components/Button";
import { useAuth } from "../security/authContext";
import Swal from "sweetalert2";
import Input from "../components/Input";

// Página de acceso con validación
function Access() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [userAccount, setUserAccount] = useState('');
    const [userPassword, setUserPassword] = useState('');

    // Manejar el acceso
    const handleAccess = async () => {
        // Validar campos obligatorios
        if (!userAccount || !userPassword) {
            Swal.fire(
                "Validación",
                "Ingrese usuario y contraseña",
                "warning"
            );
            return;
        }

        // Intentar acceso
        const success = await login(userAccount, userPassword);
        if (success) {
            Swal.fire(
                "Bienvenido",
                `Acceso exitoso`,
                "success"
            );
            navigate("/panel");
        } else {
            Swal.fire(
                "Acceso Denegado",
                "Las credenciales son inválidas",
                "error"
            );
        }
    };

    return (
        <Container maxWidth="sm" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <Box sx={{ width: '100%', maxWidth: 400 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 3 }}>
                    Ingrese sus Credenciales
                </Typography>
                <Input
                    placeholder="Usuario"
                    value={userAccount}
                    onChange={(event) => setUserAccount(event.target.value)}
                    fullWidth
                />
                <Input
                    placeholder="Contraseña"
                    type="password"
                    value={userPassword}
                    onChange={(event) => setUserPassword(event.target.value)}
                    fullWidth
                />
                <Button
                    fullWidth
                    variant="contained"
                    onClick={handleAccess}
                    sx={{ mt: 3 }}
                >
                    Ingresar
                </Button>
            </Box>
        </Container>
    );
}

export default Access;
