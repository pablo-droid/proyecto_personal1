import { useAuth } from "../../hooks/useAuth";

export const ProfilePage = () => {
    const { user } = useAuth();

    return (
        <>
            <h1>@{user.username}</h1>
        </>
    );
}