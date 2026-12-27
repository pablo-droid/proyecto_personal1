import { Link } from 'react-router';
import './TagContainer.css';

export const TagContainer = ({ tags, onTagClick }) => {
    return (
        <div className='flex-display tag-container'>
            {tags?.map((tag) => (
                <Link className='tag-link' key={tag} to={`/?search=${tag}`} onClick={() => onTagClick(tag)}>
                    #{tag}
                </Link>
            ))}
        </div>
    );
}