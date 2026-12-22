import { Suspense, useState, useLayoutEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls, useGLTF, useTexture } from "@react-three/drei";
import { MeshBasicMaterial, SRGBColorSpace } from "three";
import editor from "./editor.svg?url";
import Icon from "../Icon";

function Computer({ onReady }) {
  const { scene, materials } = useGLTF("/mouad_pc/pcMouad.gltf");
  const display = useTexture(editor);
  useLayoutEffect(() => {
    // Match the monitor's UVs without changing the original glTF assets.
    const screen = materials["Material.074_30"] && scene.getObjectByProperty("material", materials["Material.074_30"]);
    onReady(true);
    if (!screen) return;
    const original = screen.material;
    display.flipY = false;
    display.colorSpace = SRGBColorSpace;
    display.needsUpdate = true;
    const material = new MeshBasicMaterial({ map: display, side: original.side, toneMapped: false });
    screen.material = material;
    return () => {
      screen.material = original;
      material.dispose();
    };
  }, [display, materials, scene, onReady]);
  return <Center><primitive object={scene} rotation={[0, -0.2, 0]} /></Center>;
}

export default function ComputersCanvas() {
  const [dragged, setDragged] = useState(false);
  const [ready, setReady] = useState(false);
  return (
    <>
      <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [18, 5, 9], fov: 36 }}>
        <hemisphereLight intensity={1.4} groundColor="#6456a1"/>
        <directionalLight position={[6, 9, 5]} intensity={3.8}/>
        <pointLight position={[-4, 6, 2]} color="#987aff" intensity={100}/>
        <Suspense fallback={null}><Computer onReady={setReady}/></Suspense>
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.55}
          minPolarAngle={Math.PI * .32} maxPolarAngle={Math.PI * .48}
          onStart={() => setDragged(true)}/>
      </Canvas>
      {!ready && <span className="loading-scene" role="status">Loading 3D workstation…</span>}
      {ready && !dragged && <span className="rotate"><Icon name="rotate" size={19}/>Drag to rotate</span>}
    </>
  );
}
