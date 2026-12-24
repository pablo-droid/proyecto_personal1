import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useFetch } from '../../hooks/useFetch';
import { apiFetch } from '../../api/apiFetch';
import { ModelCard } from '../../components/ModelCard';
import { ModelViewport } from '../../components/ModelViewport';
import { GLBModel } from '../../components/GLBModel';
import { Pagination } from '../../components/Pagination';
import { ModelForm } from '../../components/ModelForm';
import { useNavigate } from 'react-router';
import { FormattedDate } from '../../components/FormattedDate';
import { ConfirmPopup } from '../../components/ConfirmPopup';

export const MyUploadsPage = () => {
    const { user } = useAuth();
    const { data, isLoading, error, fetchData } = useFetch();
    const [page, setPage] = useState(1);
    const [models, setModels] = useState([]);
    const [editError, setEditError] = useState(null);
    const [editingModel, setEditingModel] = useState(null);
    const [deletingId, setDeletingId] = useState(0);

    const navigate = useNavigate();

    const PAGINATION_NUM = 6;

    useEffect(() => {
        fetchData(`/models?page=${page}&limit=${PAGINATION_NUM}&user_id=${user.id}`);
    }, [page]);

    useEffect(() => {
        if (data) {
            setModels(data.results);
        }
    }, [data]);

    const handleEditSubmit = (modelData) => {
        setEditingModel(null);
        if (modelData) {
            setModels(models.map((model) => (model.id === modelData.id ? modelData : model)));
        }
    }

    const handleDelete = async () => {
        const id = deletingId;
        
        setDeletingId(0);
        setEditError(null);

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
            setEditError(error);
        }
    }

    const handleTagClick = (tag) => {
        navigate(`/?search=${tag}`);
    }

    return (
        <>
            <h1>MY UPLOADS</h1>

            {editError && <p>{editError.message}</p>}

            <div className='flex-display flex-column'>
                {isLoading ? (
                    <p>Now loading...</p>
                ) : error ? (
                    <p>{error.message}</p>
                ) : (
                    models.map((model) => editingModel && model.id === editingModel.id ? (
                        <ModelCard key={model.id}>
                            <ModelForm key={editingModel.id} model={editingModel} onSubmit={handleEditSubmit}/>
                            <button type='button' onClick={() => setEditingModel(null)}>Cancel</button>
                        </ModelCard>
                    ) : (
                            <ModelCard key={model.id}>
                                <ModelViewport backgroundColor={model.background_color}>
                                    <GLBModel path={model.glb_url} />
                                </ModelViewport>
                                <FormattedDate timestamp={model.created_at}/>
                                <div>
                                    {model.tags?.map((tag) => (
                                        <button key={tag} type='button' onClick={() => handleTagClick(tag)}>#{tag}</button>
                                    ))}
                                </div>
                                <button type='button' onClick={() => setEditingModel(model)}>Edit</button>
                                <button type='button' onClick={() => setDeletingId(model.id)}>Delete</button>
                            </ModelCard>
                        )
                    )
                )}

                <Pagination page={page} totalPages={data?.totalPages} onPageChange={setPage} />
            </div>

            <ConfirmPopup isHidden={!Boolean(deletingId)} message='Are you sure you want to delete the model?' onCancel={() => setDeletingId(0)} onDelete={handleDelete} />
        </>
    );
}