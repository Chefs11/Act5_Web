import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Typography, Box } from '@mui/material';
import Button from "../../components/Button";
import Table from "../../components/Table";
import { removeMember } from "../../services/accountService";
import Swal from "sweetalert2";

// Página para listar todos los miembros
function AccountList() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Obtener miembros de la API y del localStorage
    const getMembers = async () => {
        try {
            const response = await fetch('https://fakestoreapi.com/users');
            const apiMembers = await response.json();

            // Obtener miembros creados localmente
            const localMembers = JSON.parse(localStorage.getItem("localAccounts")) || [];

            // Obtener IDs de miembros removidos (persistencia)
            const removedMembers = JSON.parse(localStorage.getItem("removedAccounts")) || [];

            // Filtrar miembros de la API que hayan sido marcados como removidos
            const filteredApiMembers = apiMembers.filter(m => !removedMembers.includes(Number(m.id)));

            // Combinar miembros de la API (filtrados) con los del localStorage
            setMembers([...filteredApiMembers, ...localMembers]);
        } catch (error) {
            console.error('Error al cargar miembros:', error);
            Swal.fire('Error', 'No se pudieron cargar los miembros', 'error');
        } finally {
            setLoading(false);
        }
    };

    // Remover un miembro
    const handleRemove = async (accountId) => {
        const result = await Swal.fire({
            title: '¿Deseas remover este miembro?',
            text: 'Esta acción no se puede deshacer',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, remover',
            cancelButtonText: 'No, cancelar'
        });

        if (result.isConfirmed) {
            try {
                // Revisar si el miembro es uno creado localmente
                const localMembers = JSON.parse(localStorage.getItem("localAccounts")) || [];
                const isLocal = localMembers.some(m => Number(m.id) === Number(accountId));

                if (isLocal) {
                    // Eliminar del array local y persistir
                    const newLocal = localMembers.filter(m => Number(m.id) !== Number(accountId));
                    localStorage.setItem("localAccounts", JSON.stringify(newLocal));
                    setMembers(prev => prev.filter(member => Number(member.id) !== Number(accountId)));
                } else {
                    // Intentar remover en la API
                    await removeMember(accountId);

                    // Guardar ID en 'removedAccounts' para que no vuelva a aparecer al recargar
                    const removedMembers = JSON.parse(localStorage.getItem("removedAccounts")) || [];
                    if (!removedMembers.includes(Number(accountId))) {
                        removedMembers.push(Number(accountId));
                        localStorage.setItem("removedAccounts", JSON.stringify(removedMembers));
                    }

                    // Actualizar estado local
                    setMembers(prev => prev.filter(member => Number(member.id) !== Number(accountId)));
                }

                Swal.fire("Removido", "El miembro fue removido", "success");
            } catch (error) {
                console.error('Error al remover miembro:', error);
                Swal.fire("Error", "No se pudo remover el miembro", "error");
            }
        }
    };

    // Cargar miembros al montar
    useEffect(() => {
        getMembers();
    }, []);

    if (loading) {
        return <Typography>Cargando miembros...</Typography>;
    }

    return (
        <Container maxWidth="lg">
            <Box sx={{ mb: 3 }}>
                <Button
                    variant="contained"
                    onClick={() => navigate("/accounts/create")}
                >
                    Agregar Miembro
                </Button>
            </Box>

            <Table
                members={members}
                onRemove={handleRemove}
            />
        </Container>
    );
}

export default AccountList;
