import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useFetch } from '../../hooks/useFetch';
import { apiFetch } from '../../api/apiFetch';
import { ModelCard } from '../../components/ModelCard';
import { ModelViewport } from '../../components/ModelViewport';
import { GLBModel } from '../../components/GLBModel';
import { FormattedDate } from '../../components/FormattedDate';
import { Pagination } from '../../components/Pagination';
import { FetchState } from '../../components/FetchState';
import { TagContainer } from '../../components/TagContainer';

export const FavoritesPage = () => {
    const { data, isLoading, error, fetchData } = useFetch();
    const [page, setPage] = useState(1);
    const [models, setModels] = useState([]);

    const navigate = useNavigate();

    const PAGINATION_NUM = 10;

    useEffect(() => {
        fetchData(`/favorites?page=${page}&limit=${PAGINATION_NUM}`);
    }, [page]);

    useEffect(() => {
        if (data) {
            setModels(data.results);
        }
    }, [data]);

    const handleFavoriteClick = async (id) => {
        try {
            await apiFetch(`/favorites/${id}`, {
                method: 'POST'
            });

            if (models.length === 1 && page > 1) {
                setPage(page - 1);
            } else {
                setModels(models.filter((model) => model.id !== id));
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleUserClick = (username) => {
        navigate(`/?search=@${username}`);
    }

    const handleTagClick = (tag) => {
        navigate(`/?search=${tag}`);
    }

    return (
        <>
            <h1>FAVORITES</h1>
            <div className='flex-display flex-column'>
                <FetchState isLoading={isLoading} error={error}>
                    {models.map((model) => (
                        <ModelCard key={model.id}>
                            <ModelViewport backgroundColor={model.background_color}>
                                <GLBModel path={model.glb_url} />
                            </ModelViewport>
                            <button type='button' onClick={() => (handleUserClick(model.users.username))}>@{model.users.username}</button>
                            <FormattedDate timestamp={model.created_at} />
                            <button type="button" onClick={() => handleFavoriteClick(model.id)}>♥</button>
                            <TagContainer tags={model.tags} onTagClick={handleTagClick}/>
                        </ModelCard>
                    ))}
                </FetchState>

                <Pagination page={page} totalPages={data?.totalPages} onPageChange={setPage} />
            </div>
        </>
    );
}