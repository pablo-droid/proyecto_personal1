export const TagContainer = ({ tags, onTagClick }) => {
    return (
        <div>
            {tags?.map((tag) => (
                <button key={tag} type='button' onClick={() => onTagClick(tag)}>#{tag}</button>
            ))}
        </div>
    );
}