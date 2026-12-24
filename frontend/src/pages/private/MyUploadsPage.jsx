import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useFetch } from '../../hooks/useFetch';
import { apiFetch } from '../../api/apiFetch';
import { ModelCard } from '../../components/ModelCard';
import { ModelViewport } from '../../components/ModelViewport';
import { GLBModel } from '../../components/GLBModel';
import { Pagination } from '../../components/Pagination';


export const MyUploadsPage = () => {
    const { user } = useAuth();
    const { data, isLoading, error, fetchData } = useFetch();
    const [page, setPage] = useState(1);
    const [models, setModels] = useState([]);

    const PAGINATION_NUM = 6;

    useEffect(() => {
        fetchData(`/models?page=${page}&limit=${PAGINATION_NUM}&user_id=${user.id}`);
    }, [page]);

    useEffect(() => {
        if (data) {
            setModels(data.results);
        }
    }, [data]);

    const handleDelete = async (id) => {
        //@TODO: confirmation popup
        try {
            await apiFetch(`/models/${id}`, {
                method: 'DELETE'
            });

            if (models.length === 1 && page > 1) {
                setPage(page - 1);
            } else {
                setModels(models.filter((model) => model.id !== id));
            }
        } catch (error) {

        }
    }

    return (
        <>
            <h1>MY UPLOADS</h1>

            <div className='flex-display flex-column'>
                {isLoading ? (
                    <p>Now loading...</p>
                ) : error ? (
                    <p>{error.message}</p>
                ) : (
                    models.map((model) => {
                        return (
                            <ModelCard key={model.id}>
                                <ModelViewport backgroundColor={model.background_color}>
                                    <GLBModel path={model.glb_url} />
                                </ModelViewport>
                                {/*<button type='button'>Edit</button>*/}
                                <button type='button' onClick={() => handleDelete(model.id)}>Delete</button>
                            </ModelCard>
                        );
                    })
                )}

                <Pagination page={page} totalPages={data?.totalPages} onPageChange={setPage} />
            </div>
        </>
    );
}