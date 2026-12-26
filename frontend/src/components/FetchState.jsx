export const FetchState = ({ children, isLoading, error }) => {
    return (
        <>
            {isLoading ? (
                <p> Now loading...</p >
            ) : error ? (
                <p>{error.message}</p>
            ) : (
                children
            )}
        </>
    );
}