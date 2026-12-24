export const FormattedDate = ({ timestamp }) => {
    return (
        <span>{new Date(timestamp).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
    );
}