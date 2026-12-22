import { OrbitControls, PerspectiveCamera, View } from "@react-three/drei";
import { Suspense } from "react";
import { ErrorBoundary } from "./ErrorBoundary";
import './ModelViewport.css'

export const ModelViewport = ({ children, username, backgroundColor='#000000' }) => {
    return (
        <div className='card'>
            <View className='card-viewport'>
                <PerspectiveCamera makeDefault fov={43} position={[0, 0, 5]} />
                <color attach='background' args={[backgroundColor]} />
                <ambientLight intensity={Math.PI / 2} />
                <directionalLight position={[0, 0, 5]} />
                <ErrorBoundary fallback={null}>
                    <Suspense fallback={null}>
                        {children}
                    </Suspense>
                </ErrorBoundary>
                <OrbitControls makeDefault enableZoom={false} enablePan={false} />
            </View>
            <p>username</p>
        </div>
    );
}