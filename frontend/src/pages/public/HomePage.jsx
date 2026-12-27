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
import { FetchState } from '../../components/FetchState';
import { TagContainer } from '../../components/TagContainer';
import { ConfirmPopup } from '../../components/ConfirmPopup';
import { CommentSection } from '../../components/CommentSection';

export const HomePage = () => {
    const { user, isLogged } = useAuth();
    const { data, isLoading, error, fetchData, refetch } = useFetch();
    const [page, setPage] = useState(1);
    const [favorites, setFavorites] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
    const [deletingId, setDeletingId] = useState(0);
    const [editError, setEditError] = useState(null);

    const query = searchParams.get('search') || '';

    const PAGINATION_NUM = 5;

    useEffect(() => {
        const searchQuery = query.trim() ? `&search=${query.trim()}` : '';
        fetchData(`/models?page=${page}&limit=${PAGINATION_NUM}${searchQuery}`);
    }, [page, query]);

    useEffect(() => {
        setEditError(null);

        if (!isLogged || user?.role !== 'user') {
            setFavorites([]);
            return;
        }

        const loadFavorites = async () => {
            try {
                const response = await apiFetch('/favorites/ids');
                setFavorites(response.data || []);
            } catch (error) {
                setEditError(error);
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

    const handleDeleteModel = async () => {
        const id = deletingId;

        setDeletingId(0);
        setEditError(null);

        try {
            await apiFetch(`/models/${id}`, {
                method: 'DELETE'
            });

            if (data?.results.length === 1 && page > 1) {
                setPage(page - 1);
            } else {
                refetch();
            }
        } catch (error) {
            setEditError(error);
        }
    }

    return (
        <>
            <form className='flex-display search-form' onSubmit={handleSubmit}>
                <input key={query} type='search' name='query' placeholder='Search @username' defaultValue={query} />
                <button type='submit'>Search</button>
            </form>

            {editError && <p>{editError.message}</p>}

            <div className='flex-display flex-column'>
                <FetchState isLoading={isLoading} error={error}>
                    {data?.results.map((model) => (
                        <ModelCard key={model.id}>
                            <ModelViewport backgroundColor={model.background_color}>
                                <GLBModel path={model.glb_url} />
                            </ModelViewport>
                            <button type='button' onClick={() => (handleUserClick(model.users.username))}>@{model.users.username}</button>
                            <FormattedDate timestamp={model.created_at} />
                            {isLogged && user.role === 'user' &&
                                <button type="button" onClick={() => handleFavoriteClick(model.id)}>
                                    {favorites.includes(model.id) ? '♥' : '♡'}
                                </button>
                            }
                            <TagContainer tags={model.tags} onTagClick={handleTagClick}/>
                            <CommentSection modelId={model.id}/>
                            {user?.role === 'admin' &&
                                <button type='button' onClick={() => setDeletingId(model.id)}>Delete</button>
                            }
                        </ModelCard>
                    ))}
                </FetchState>

                <Pagination page={page} totalPages={data?.totalPages} onPageChange={setPage} />
            </div>

            <ConfirmPopup isHidden={!Boolean(deletingId)} message='Are you sure you want to delete the model?' onCancel={() => setDeletingId(0)} onDelete={handleDeleteModel} />
        </>
    );
}