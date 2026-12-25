import { useEffect, useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { apiFetch } from '../../api/apiFetch';
import { Pagination } from '../../components/Pagination';
import { FormattedDate } from '../../components/FormattedDate';
import { useAuth } from '../../hooks/useAuth';
import { ConfirmPopup } from '../../components/ConfirmPopup';

export const UsersPage = () => {
    const { user: currentUser } = useAuth();
    const { data, isLoading, error, fetchData } = useFetch();
    const [search, setSearch] = useState('');
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [deletingUser, setDeletingUser] = useState(null);
    const [deletingError, setDeletingError] = useState(null);

    const PAGINATION_NUM = 10;

    useEffect(() => {
        const searchQuery = search.trim() ? `&search=${search.trim()}` : '';
        fetchData(`/auth?page=${page}&limit=${PAGINATION_NUM}${searchQuery}`);
    }, [page, search]);

    useEffect(() => {
        if (data) {
            setUsers(data.results);
        }
    }, [data]);

    const handleSubmit = (event) => {
        event.preventDefault();
        setPage(1);
        setSearch(event.target.query.value.trim());
    }

    const handleDelete = async () => {
        if (!deletingUser) {
            return;
        }

        const { id } = deletingUser;
        setDeletingUser(null);
        setDeletingError(null);

        try {
            await apiFetch(`/auth/${id}`, {
                method: 'DELETE'
            });

            if (users.length === 1 && page > 1) {
                setPage(page - 1);
            } else {
                setUsers(users.filter((user) => user.id !== id));
            }
        } catch (error) {
            setDeletingError(error);
        }
    }

    return (
        <>
            <h2>USERS</h2>

            {deletingError && <p>{deletingError.message}</p>}

            <form onSubmit={handleSubmit}>
                <input type='text' name='query' placeholder='Search @username' />
                <input type='submit' value='Search' />
            </form>

            <div>
                {isLoading ? (
                    <p>Now loading...</p>
                ) : error ? (
                    <p>{error.message}</p>
                ) : (
                    users.map((user) => {
                        return (
                            <div key={user.id}>
                                <span>@{user.username} [{user.role}] </span>
                                <FormattedDate timestamp={user.created_at} />
                                {currentUser.id !== user.id &&
                                    <button type="button" onClick={() => setDeletingUser(user)}>Delete</button>
                                }
                            </div>
                        );
                    })
                )}

                <Pagination page={page} totalPages={data?.totalPages} onPageChange={setPage} />
            </div>

            <ConfirmPopup isHidden={!Boolean(deletingUser)} message={`Are you sure you want to delete @${deletingUser?.username}?`} onCancel={() => setDeletingUser(null)} onDelete={handleDelete} />
        </>
    );
}