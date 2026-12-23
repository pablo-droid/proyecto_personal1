import { useEffect, useState } from 'react';
import { apiFetch } from '../../api/apiFetch';
import { ModelViewport } from '../../components/ModelViewport';
import { GLBModel } from '../../components/GLBModel';

export const ProfilePage = () => {
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [backgroundColor, setBackgroundColor] = useState('#2b2b2b');

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);
    
    const handleSubmit = async (event) => {
        event.preventDefault();

        setError(null);
        setIsSubmitting(true);

        try {
            const body = new FormData(event.target);

            await apiFetch('/models', {
                method: 'POST',
                body
            });
        } catch (error) {
            setError(error);
        } finally {
            setIsSubmitting(false);
        }
    }

    const handleFile = (event) => {
        const url = event.target.files[0];
        if (url) {
            setPreviewUrl(URL.createObjectURL(url));
        }
    }

    const handleColor = (event) => {
        setBackgroundColor(event.target.value);
    }

    return (
        <>
            <h1>PROFILE</h1>

            <form onSubmit={handleSubmit}>
                <input type='file' name='file' accept='.glb,model/gltf-binary' required onChange={handleFile} />
                <input type='color' name='background_color' defaultValue='#2b2b2b' onChange={handleColor}/>
                <input type='submit' value='Post' disabled={isSubmitting}/>
            </form>
            {error && <p>{error.message}</p>}

            <div className='model-card'>
                <ModelViewport backgroundColor={backgroundColor}>
                    {previewUrl && <GLBModel path={previewUrl} />}
                </ModelViewport>
            </div>
        </>
    );
}