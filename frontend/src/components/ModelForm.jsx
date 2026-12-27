import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiFetch';
import { ModelViewport } from '../components/ModelViewport';
import { GLBModel } from '../components/GLBModel';

export const ModelForm = ({ onSubmit = null, model = null }) => {
    const isEditing = Boolean(model);

    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(isEditing ? model.glb_url : null);
    const [backgroundColor, setBackgroundColor] = useState(isEditing ? model.background_color : '#2b2b2b');

    useEffect(() => {
        return () => {
            if (!isEditing && previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl, isEditing]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError(null);
        setIsSubmitting(true);

        try {
            if (isEditing) {
                const response = await apiFetch(`/models/${model.id}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ background_color: backgroundColor, tags: event.target.tags.value })
                });

                if (onSubmit) {
                    onSubmit(response.data);
                }
            } else {
                const body = new FormData(event.target);

                const response = await apiFetch('/models', {
                    method: 'POST',
                    body
                });

                if (onSubmit) {
                    onSubmit(response.data);
                }
            }
        } catch (error) {
            setError(error);
        } finally {
            setIsSubmitting(false);
        }
    }

    const handleFile = (event) => {
        const file = event.target.files[0];
        if (file) {
            setPreviewUrl(URL.createObjectURL(file));
        }
    }

    const handleColor = (event) => {
        setBackgroundColor(event.target.value);
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                {!isEditing && (
                    <input type='file' name='file' accept='.glb,model/gltf-binary' required onChange={handleFile} />
                )}
                <input type='color' name='background_color' defaultValue={backgroundColor} onChange={handleColor} />
                <input type='text' name='tags' defaultValue={model?.tags?.join(' ') || ''} placeholder='Tags '/>
                <button type='submit' disabled={isSubmitting}>{isEditing ? 'Save' : 'Post'}</button>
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