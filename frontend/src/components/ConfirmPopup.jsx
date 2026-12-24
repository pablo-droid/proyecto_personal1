import { useEffect, useRef } from 'react';
import './ConfirmPopup.css';

export const ConfirmPopup = ({ isHidden, message, onCancel, onDelete }) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!isHidden && !dialog.open) {
            dialog.showModal();
        } else if (isHidden && dialog.open) {
            dialog.close();
        }

    }, [isHidden]);
    
    return (
        <dialog className='confirm-popup' ref={dialogRef} onClose={onCancel}>
            <p>{message}</p>
            <div>
                <button type='button' onClick={onCancel}>Cancel</button>
                <button type='button' onClick={onDelete}>Delete</button>
            </div>
        </dialog>
    );
}