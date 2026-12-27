import { useAuth } from '../../hooks/useAuth';
import { useState } from 'react';
import { apiFetch } from '../../api/apiFetch';
import { FormattedDate } from '../../components/FormattedDate';
import { ConfirmPopup } from '../../components/ConfirmPopup';
import { UserLink } from '../../components/UserLink';

export const ProfilePage = () => {
    const { user, logout } = useAuth();
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState(null);

    const handleDelete = async () => {
        setDeleting(false);
        setError(null);

        try {
            await apiFetch(`/auth/${user.id}`, {
                method: 'DELETE'
            });

            await logout();
        } catch (error) {
            setError(error);
        }
    }

    return (
        <>
            <UserLink username={user.username}/>
            <span>Joined:</span>
            <FormattedDate timestamp={user.created_at}/>
            <button type='button' onClick={() => setDeleting(true)}>Delete account</button>
            {error && <p>{error.message}</p>}
            <ConfirmPopup isHidden={!deleting} message='Are you sure you want to delete your account?' onCancel={() => setDeleting(false)} onDelete={handleDelete} />
        </>
    );
}