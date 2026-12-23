import './ModelCard.css';

export const ModelCard = ({children, model}) => {
    return (
        <div className='model-card'>
            {children}
            <p>@{model.users.username}</p>
        </div>
    );
}