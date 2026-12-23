import { useState } from 'react';
import { apiFetch } from '../api/apiFetch';

export const useFetch = () => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async (query, options = {}) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiFetch(query, options);
            setData(response.data);
            return response;
        } catch (error) {
            setError(error);
            return error;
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