import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import type { Mesh } from 'three';

/** 线框二十面体 + 内部实心核心，缓慢自转 + 浮动 */
function Geometry() {
  const outer = useRef<Mesh>(null);
  const inner = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (outer.current) {
      outer.current.rotation.x += delta * 0.15;
      outer.current.rotation.y += delta * 0.2;
    }
    if (inner.current) {
      inner.current.rotation.x -= delta * 0.1;
      inner.current.rotation.y -= delta * 0.12;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.2}>
      {/* 外层线框 */}
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.7, 1]} />
        <meshStandardMaterial color="#FF6B2B" wireframe transparent opacity={0.5} />
      </mesh>
      {/* 内层核心 */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#1A1A1A"
          emissive="#FF6B2B"
          emissiveIntensity={0.4}
          flatShading
        />
      </mesh>
    </Float>
  );
}

export default function Scene3DCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#FF8F5E" />
      <pointLight position={[-5, -3, -5]} intensity={0.5} color="#FF6B2B" />
      <Geometry />
    </Canvas>
  );
}
