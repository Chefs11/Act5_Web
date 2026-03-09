// Constante con la URL base de la API
const MEMBERS_API = "https://fakestoreapi.com/users";

// Servicio para eliminar un miembro
export const removeMember = async (accountId) => {
    try {
        const res = await fetch(`${MEMBERS_API}/${accountId}`, {
            method: "DELETE"
        });
        return await res.json();
    } catch (error) {
        console.error('Error al remover miembro:', error);
        throw error;
    }
};

// Servicio para crear un nuevo miembro
export const addMember = async (memberData) => {
    try {
        const res = await fetch(MEMBERS_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(memberData)
        });
        return await res.json();
    } catch (error) {
        console.error('Error al agregar miembro:', error);
        throw error;
    }
};
