import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';

export const LoginPage = () => {
    const { login } = useAuth();
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError(null);
        setIsSubmitting(true);

        try {
            await login(
                event.target.username.value,
                event.target.password.value
            );
        } catch (error) {
            setError(error);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type='text' name='username' required placeholder='user name' />
                <input type='password' name='password' required placeholder='password' />
                <button type='submit' disabled={isSubmitting}>Log in</button>
            </form>
            {error && <p>{error.message}</p>}
        </>
    );
}