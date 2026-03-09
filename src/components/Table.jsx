import { Table as MuiTable, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import Button from "./Button";
import { useNavigate } from "react-router-dom";

// Tabla reutilizable para mostrar miembros con Material Design
function Table({ members = [], onRemove }) {
    const navigate = useNavigate();

    return (
        <TableContainer component={Paper} sx={{ mt: 3 }}>
            <MuiTable>
                <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Nombre Completo</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Ciudad</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Teléfono</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Opciones</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {members.map((member) => (
                        <TableRow key={member.id} hover>
                            <TableCell>{member.id}</TableCell>
                            <TableCell>{member?.name?.firstname} {member?.name?.lastname}</TableCell>
                            <TableCell>{member.email}</TableCell>
                            <TableCell>{member?.address?.city}</TableCell>
                            <TableCell>{member.phone}</TableCell>
                            <TableCell>
                                <Button 
                                    variant="outlined" 
                                    size="small"
                                    onClick={() => navigate(`/accounts/${member.id}`)}
                                    sx={{ mr: 1 }}
                                >
                                    Detalles
                                </Button>
                                <Button 
                                    variant="outlined" 
                                    color="error"
                                    size="small"
                                    onClick={() => onRemove(member.id)}
                                >
                                    Remover
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </MuiTable>
        </TableContainer>
    );
}

export default Table;
