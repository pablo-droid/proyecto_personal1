import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';

export const RegisterPage = () => {
    const { register } = useAuth();
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError(null);
        setIsSubmitting(true);

        try {
            await register(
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
            <h1>REGISTER</h1>
            <form onSubmit={handleSubmit}>
                <input type='text' name='username' required placeholder='user name' />
                <input type='password' name='password' required placeholder='password' />
                <input type='submit' value='Register' disabled={isSubmitting}/>
            </form>
            {error && <p>{error.message}</p>}
        </>
    );
}