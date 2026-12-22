import { useState } from 'react';

const { VITE_API_URL } = import.meta.env;

export const useFetch = (loading = false) => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(loading);
    const [error, setError] = useState(null);

    const fetchData = async (query, options = {}) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(VITE_API_URL + query, {
                ...options,
                credentials: 'include'
            });
            const result = await response.json();
            if (!response.ok) {
                throw result;
            }
            setData(result.data);
            return result;
        } catch (error) {
            setError(error);
        } finally {
            setIsLoading(false);
        }
    }

    return {
        data,
        isLoading,
        error,
        fetchData
    };
}