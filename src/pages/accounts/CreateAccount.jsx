import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, CardContent, Typography, Box, Alert } from '@mui/material';
import { addMember } from "../../services/accountService";
import Swal from "sweetalert2";
import Input from "../../components/Input";
import Button from "../../components/Button";

// Página para crear un nuevo miembro con validación
function CreateAccount() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        city: ""
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    // Manejar cambios en los campos
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Validar el formulario
    const validateForm = () => {
        if (!formData.fullName || !formData.email || !formData.phone || !formData.city) {
            setError("Todos los campos son requeridos");
            return false;
        }

        // Validación de email
        const emailRegex = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i;
        if (!emailRegex.test(formData.email)) {
            setError("El correo electrónico no es válido");
            return false;
        }

        // Validación de teléfono
        if (isNaN(formData.phone)) {
            setError("El teléfono debe contener solo números");
            return false;
        }

        return true;
    };

    // Manejar el envío del formulario
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!validateForm()) {
            return;
        }

        try {
            const accountData = {
                name: {
                    firstname: formData.fullName,
                    lastname: ""
                },
                email: formData.email,
                phone: formData.phone,
                address: {
                    city: formData.city
                }
            };

            await addMember(accountData);

            // Guardar en localStorage para persistencia
            const localAccounts = JSON.parse(localStorage.getItem("localAccounts")) || [];
            localAccounts.push({
                ...accountData,
                id: Math.floor(Math.random() * 1000)
            });
            localStorage.setItem("localAccounts", JSON.stringify(localAccounts));

            Swal.fire("Éxito", "El miembro fue agregado exitosamente", "success");
            navigate("/accounts/list");
        } catch (error) {
            console.error('Error al agregar miembro:', error);
            setError("No se pudo agregar el miembro");
        }
    };

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Card>
                <CardContent>
                    <Typography variant="h5" component="h2" gutterBottom sx={{ textAlign: 'center' }}>
                        Agregar Nuevo Miembro
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                        <Input
                            label="Nombre Completo"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                        <Input
                            label="Correo Electrónico"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                        <Input
                            label="Teléfono"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                        <Input
                            label="Ciudad"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            fullWidth
                            required
                        />

                        {error && <Alert severity="error" sx={{ mt: 2, mb: 2 }}>{error}</Alert>}

                        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                            >
                                Agregar Miembro
                            </Button>
                            <Button
                                fullWidth
                                variant="outlined"
                                onClick={() => navigate("/accounts/list")}
                            >
                                Cancelar
                            </Button>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
}

export default CreateAccount;
