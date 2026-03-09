// URL base para autenticación
const AUTH_API = "https://fakestoreapi.com/auth/login";

// Servicio para validar credenciales de acceso
const accessService = async (userAccount, userPassword) => {
    try {
        const response = await fetch(AUTH_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: userAccount, password: userPassword })
        });

        if (!response.ok) {
            return null;
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error en validación de acceso:', error);
        return null;
    }
};

export default accessService;
