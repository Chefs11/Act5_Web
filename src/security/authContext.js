import { createContext, useContext } from "react";  

// Contexto para gestionar el estado de autenticación
export const SessionContext = createContext();

// Hook para acceder al contexto de sesión
export const useAuth = () => {
    return useContext(SessionContext);
};
