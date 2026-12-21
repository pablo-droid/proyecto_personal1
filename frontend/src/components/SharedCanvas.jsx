import { View } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

export const SharedCanvas = () => {
    return (
        <Canvas
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                pointerEvents: 'none',
                zIndex: 1
            }}
            fallback={<div>WebGL is not supported.</div>}
            eventSource={document.getElementById('root')}
        >
            <View.Port/>
        </Canvas>
    );
}