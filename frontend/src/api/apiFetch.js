const { VITE_API_URL } = import.meta.env;

export const apiFetch = async (query, options = {}) => {
    try {
        const response = await fetch(VITE_API_URL + query, {
            ...options,
            credentials: 'include'
        });

        const result = await response.json();

        if (!response.ok) {
            throw result;
        }

        return result;
    } catch (error) {
        throw error;
    }
}


