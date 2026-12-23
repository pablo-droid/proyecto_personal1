import './ModelCard.css';

export const ModelCard = ({children, model, onUserClick=null}) => {
    const handleUserClick = () => {
        if (onUserClick) {
            onUserClick(model.users.username);
        }
    }

    return (
        <div className='model-card'>
            {children}
            {onUserClick ? (
                <button onClick={handleUserClick}>@{model.users.username}</button>
            ) : (
                <p>@{model.users.username}</p>
            )}
            
        </div>
    );
}