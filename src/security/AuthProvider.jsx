import { useEffect, useState } from "react";
import { SessionContext } from "./authContext";
import accessService from "../services/AccessService";

// Proveedor de sesión que envuelve toda la aplicación
function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);

    // Verificar si hay una sesión guardada al inicializar
    useEffect(() => {
        const savedSession = localStorage.getItem('userSession');
        if (savedSession) {
            setCurrentUser(JSON.parse(savedSession));
        }
    }, []);

    // Función para iniciar sesión del usuario
    const login = async (userAccount, userPassword) => {
        const credentials = await accessService(userAccount, userPassword);

        if (!credentials) {
            return false;
        }

        localStorage.setItem("token", credentials.token);
        localStorage.setItem("userSession", JSON.stringify(true));
        setCurrentUser(true);

        return true;
    };

    // Función para cerrar sesión
    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem('userSession');
        localStorage.removeItem('token');
    };

    return (
        <SessionContext.Provider value={{ currentUser, login, logout, isLogged: !!currentUser }}>
            {children}
        </SessionContext.Provider>
    );
}

export default AuthProvider;
