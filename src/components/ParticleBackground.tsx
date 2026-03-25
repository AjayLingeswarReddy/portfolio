import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const count = 2000;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
      // Violet to cyan gradient
      const t = Math.random();
      col[i * 3] = 0.5 + t * 0.5;
      col[i * 3 + 1] = t * 1.0;
      col[i * 3 + 2] = 1.0;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.08} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);
  const mesh2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.15;
      meshRef.current.rotation.y = t * 0.1;
      meshRef.current.position.y = Math.sin(t * 0.5) * 0.5;
    }
    if (mesh2Ref.current) {
      mesh2Ref.current.rotation.x = t * 0.1;
      mesh2Ref.current.rotation.z = t * 0.12;
      mesh2Ref.current.position.y = Math.cos(t * 0.4) * 0.8;
    }
  });

  return (
    <>
      <mesh ref={meshRef} position={[4, 0, -5]}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial color="#7F00FF" wireframe transparent opacity={0.3} />
      </mesh>
      <mesh ref={mesh2Ref} position={[-5, 2, -8]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#00FFFF" wireframe transparent opacity={0.2} />
      </mesh>
    </>
  );
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#7F00FF" />
        <pointLight position={[-10, -10, 5]} intensity={0.3} color="#00FFFF" />
        <Particles />
        <FloatingGeometry />
      </Canvas>
    </div>
  );
}
