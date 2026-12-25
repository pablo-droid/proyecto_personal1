import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import { useFetch } from '../../hooks/useFetch';
import { apiFetch } from '../../api/apiFetch';
import { GLBModel } from '../../components/GLBModel';
import { ModelViewport } from '../../components/ModelViewport';
import { ModelCard } from '../../components/ModelCard';
import { Pagination } from '../../components/Pagination';
import { FormattedDate } from '../../components/FormattedDate';

export const HomePage = () => {
    const { isLogged } = useAuth();
    const {data, isLoading, error, fetchData} = useFetch();
    const [page, setPage] = useState(1);
    const [favorites, setFavorites] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get('search') || '';

    const PAGINATION_NUM = 10;

    useEffect(() => {
        const trimmedQuery = query.trim();
        const searchQuery = trimmedQuery ? `&search=${trimmedQuery}` : '';
        fetchData(`/models?page=${page}&limit=${PAGINATION_NUM}${searchQuery}`);
    }, [page, query]);

    useEffect(() => {
        if (!isLogged) {
            setFavorites([]);
            return;
        }

        const loadFavorites = async () => {
            try {
                const response = await apiFetch('/favorites/ids');
                setFavorites(response.data || []);
            } catch (error) {
                console.log(error);
            }
        }
        loadFavorites();
    }, [isLogged]);

    const handleSubmit = (event) => {
        event.preventDefault();
        setPage(1);
        const value = event.target.query.value.trim();
        setSearchParams(value ? { search: value } : {});
    }

    const handleUserClick = (username) => {
        setPage(1);
        setSearchParams({ search: `@${username}` });
    }

    const handleTagClick = (tag) => {
        setPage(1);
        setSearchParams({ search: tag });
    }

    const handleFavoriteClick = async (id) => {
        try {
            const response = await apiFetch(`/favorites/${id}`, {
                method: 'POST'
            });
            
            if (response.data.favorited) {
                setFavorites([id, ...favorites]);
            } else {
                setFavorites(favorites.filter((currentId) => currentId !== id));
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <h1>HOME</h1>

            <form onSubmit={handleSubmit}>
                <input type='text' name='query' placeholder='Search @username' />
                <input type='submit' value='Search' />
            </form>

            <div className='flex-display flex-column'>
                {isLoading ? (
                    <p>Now loading...</p>
                ) : error ? (
                    <p>{error.message}</p>
                ) : (
                    data?.results.map((model) => {
                        return (
                            <ModelCard key={model.id}>
                                <ModelViewport backgroundColor={model.background_color}>
                                    <GLBModel path={model.glb_url} />
                                </ModelViewport>
                                <button type='button' onClick={() => (handleUserClick(model.users.username))}>@{model.users.username}</button>
                                <FormattedDate timestamp={model.created_at}/>
                                {isLogged && 
                                    <button type="button" onClick={() => handleFavoriteClick(model.id)}>
                                        {favorites.includes(model.id) ? '♥' : '♡'}
                                    </button>}
                                <div>
                                    {model.tags?.map((tag) => (
                                        <button key={tag} type='button' onClick={() => handleTagClick(tag)}>#{tag}</button>
                                    ))}
                                </div>
                            </ModelCard>
                        );
                    })
                )}

                <Pagination page={page} totalPages={data?.totalPages} onPageChange={setPage}/>
            </div>
        </>
    );
}