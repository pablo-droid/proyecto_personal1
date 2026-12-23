import { useEffect, useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { GLBModel } from '../../components/GLBModel';
import { ModelViewport } from '../../components/ModelViewport';
import { ModelCard } from '../../components/ModelCard';
import { Pagination } from '../../components/Pagination';

const PAGINATION_NUM = 10;

export const HomePage = () => {
    const {data, isLoading, error, fetchData} = useFetch();
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetchData(`/models?page=${page}&limit=${PAGINATION_NUM}`);
    }, [page]);

    return (
        <>
            <h1>HOME</h1>
            <div className='flex-display flex-column'>
                {isLoading ? (
                    <p>Now loading...</p>
                ) : error ? (
                    <p>{error.message}</p>
                ) : (
                    data?.results.map((model) => {
                        return (
                            <ModelCard key={model.id} model={model}>
                                <ModelViewport backgroundColor={model.background_color}>
                                    <GLBModel path={model.glb_url} />
                                </ModelViewport>
                            </ModelCard>
                        );
                    })
                )}

                <Pagination page={page} totalPages={data?.totalPages} onPageChange={setPage}/>
            </div>
        </>
    );
}