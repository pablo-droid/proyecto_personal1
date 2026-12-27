import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import { FetchState } from './FetchState';
import { FormattedDate } from './FormattedDate';
import { Pagination } from './Pagination';
import { apiFetch } from '../api/apiFetch';
import { ConfirmPopup } from './ConfirmPopup';
import { UserLink } from './UserLink';

export const CommentSection = ({ modelId }) => {
    const { user, isLogged } = useAuth();
    const { data, isLoading, error, fetchData, refetch } = useFetch();
    const [isHidden, setIsHidden] = useState(true);
    const [page, setPage] = useState(1);
    const [postError, setPostError] = useState(null);
    const [deletingId, setDeletingId] = useState(0);

    const PAGINATION_NUM = 7;

    useEffect(() => {
        if (!isHidden) {
            fetchData(`/comments/${modelId}?page=${page}&limit=${PAGINATION_NUM}`);
        }
    }, [isHidden, modelId, page]);

    const handleSubmitComment = async (event) => {
        event.preventDefault();

        setPostError(null);

        try {
            await apiFetch(`/comments/${modelId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content: event.target.comment.value })
            });

            setPage(1);
            refetch();

            event.target.reset();
        } catch (error) {
            setPostError(error);
        }
    }

    const handleDelete = async () => {
        setDeletingId(0);
        setPostError(null);

        try {
            await apiFetch(`/comments/${deletingId}`, {
                method: 'DELETE'
            });

            if (data?.results.length === 1 && page > 1) {
                setPage(page - 1);
            } else {
                refetch();
            }
        } catch (error) {
            setPostError(error);
        }
    }

    return (
        <div>
            <button type='button' onClick={() => setIsHidden(!isHidden)}>{isHidden ? 'Comments' : 'Hide comments'}</button>

            {!isHidden &&
                <div>
                    {postError && <p>{postError.message}</p>}

                    {isLogged && user?.role === 'user' &&
                        <form onSubmit={handleSubmitComment}>
                            <input type='text' name='comment' maxLength={255} required placeholder='Write a comment...' />
                            <button type='submit'>Post</button>
                        </form>
                    }

                    <FetchState isLoading={isLoading} error={error}>
                        {data?.results.map((comment) => (
                            <div key={comment.id}>
                                <UserLink username={comment.users.username}/>
                                <FormattedDate timestamp={comment.created_at} />
                                <p>{comment.content}</p>
                                {user?.role === 'admin' &&
                                    <button type='button' onClick={() => setDeletingId(comment.id)}>Delete</button>
                                }
                            </div>
                        ))}
                    </FetchState>

                    <Pagination page={page} totalPages={data?.totalPages} onPageChange={setPage} />
                
                    <ConfirmPopup isHidden={!Boolean(deletingId)} message='Are you sure you want to delete the comment?' onCancel={() => setDeletingId(0)} onDelete={handleDelete} />
                </div>
            }
        </div>
    );
}