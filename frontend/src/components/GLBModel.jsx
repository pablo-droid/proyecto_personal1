import { Bounds, useGLTF } from "@react-three/drei";

export const GLBModel = ({path}) => {
    const gltf = useGLTF(path);

    return (
        <Bounds fit clip observe margin={1.5} maxDuration={0}>
            <primitive object={gltf.scene} />
        </Bounds>
    );
};