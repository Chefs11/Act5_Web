import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Container, Card, CardContent, Typography, Box } from '@mui/material';
import Button from "../../components/Button";

// Página para ver detalles de un miembro
function FindAccount() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [account, setAccount] = useState(null);
    const [loading, setLoading] = useState(true);

    // Obtener miembro por ID
    const getAccount = async () => {
        try {
            const response = await fetch(`https://fakestoreapi.com/users/${id}`);
            const data = await response.json();
            setAccount(data);
        } catch (error) {
            console.error('Error al cargar miembro:', error);
        } finally {
            setLoading(false);
        }
    };

    // Cargar miembro al montar
    useEffect(() => {
        getAccount();
    }, [id]);

    if (loading) {
        return <Typography>Cargando información...</Typography>;
    }

    if (!account) {
        return <Typography color="error">Miembro no encontrado</Typography>;
    }

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Box sx={{ mb: 2 }}>
                <Button
                    variant="outlined"
                    onClick={() => navigate("/accounts/list")}
                >
                    Volver
                </Button>
            </Box>

            <Card>
                <CardContent>
                    <Typography variant="h5" component="h2" gutterBottom>
                        Detalles del Miembro
                    </Typography>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                        <strong>ID:</strong> {account.id}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                        <strong>Nombre:</strong> {account.name.firstname} {account.name.lastname}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                        <strong>Correo:</strong> {account.email}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                        <strong>Teléfono:</strong> {account.phone}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        <strong>Ubicación:</strong> {account.address?.street}, {account.address?.city}
                    </Typography>
                </CardContent>
            </Card>
        </Container>
    );
}

export default FindAccount;
