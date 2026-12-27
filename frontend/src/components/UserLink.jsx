import { Link } from "react-router";
import './UserLink.css'

export const UserLink = ({ username, onClick }) => {
    return (
        <Link className='username-link' to={`/?search=@${username}`} onClick={onClick}>
            @{username}
        </Link>
    );
}