import { useNavigate } from "react-router";
import { ModelForm } from "../../components/ModelForm";

export const UploadPage = () => {
    const navigate = useNavigate();

    const handleSubmit = () => {
        navigate('/my_uploads');
    }

    return (
        <>
            <ModelForm onSubmit={handleSubmit}/>
        </>
    );
}