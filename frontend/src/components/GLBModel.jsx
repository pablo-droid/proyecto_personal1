import { Bounds, useGLTF } from '@react-three/drei';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

export const GLBModel = ({path}) => {
    const gltf = useGLTF(path);
    const clonedScene = useMemo(() => clone(gltf.scene), [gltf.scene]);

    return (
        <Bounds fit clip observe margin={1.5} maxDuration={0}>
            <primitive object={clonedScene} />
        </Bounds>
    );
};