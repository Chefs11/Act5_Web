import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../security/authContext";

// Componente que protege rutas que requieren autenticación
function ProtectedRoutes({ hasAccess }) {
    const { isLogged } = useAuth();

    if (!hasAccess && !isLogged) {
        return <Navigate to="/" replace />;
    }

    // Si tiene acceso, renderiza las rutas hijas
    return <Outlet />;
}

export default ProtectedRoutes;
