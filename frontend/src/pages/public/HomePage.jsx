import { useEffect } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { GLBModel } from '../../components/GLBModel';
import { ModelViewport } from '../../components/ModelViewport';

export const HomePage = () => {
    const {data, isLoading, error, fetchData} = useFetch();

    useEffect(() => {
        fetchData('/models');
    }, []);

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
                            <ModelViewport key={model.id} username={model.users.username} backgroundColor={model.background_color}>
                                <GLBModel path={model.glb_url} />
                            </ModelViewport>
                        );
                    })
                )}
            </div>
        </>
    );
}