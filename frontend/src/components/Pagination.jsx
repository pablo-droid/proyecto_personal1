export const Pagination = ({page=1, totalPages=1, onPageChange}) => {
    const handlePrev = () => {
        onPageChange(page - 1);
    }

    const handleNext = () => {
        onPageChange(page + 1);
    }

    const hide = totalPages <= 1;

    return (
        <div className='flex-display flex-column'>
            {!hide && (
                <div>
                    <button type='button' onClick={handlePrev} disabled={page <= 1}>Prev</button>
                    <span>{page}</span>
                    <button type='button' onClick={handleNext} disabled={page >= totalPages}>Next</button>
                </div>
            )}
        </div>
    );
}