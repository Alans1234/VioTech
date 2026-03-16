import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, GradientTexture, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export const TechCore: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  // Create particles
  const particles = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.05;
      pointsRef.current.rotation.x = time * 0.02;
    }
    if (sphereRef.current) {
      sphereRef.current.rotation.y = time * 0.2;
    }
  });

  return (
    <group>
      {/* Floating Abstract Core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere ref={sphereRef} args={[1.5, 64, 64]}>
          <MeshDistortMaterial
            color="#00d2ff"
            speed={3}
            distort={0.4}
            radius={1}
            emissive="#00d2ff"
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={1}
          >
            <GradientTexture
              stops={[0, 0.5, 1]}
              colors={['#00d2ff', '#9d50bb', '#00f2fe']}
            />
          </MeshDistortMaterial>
        </Sphere>
      </Float>

      {/* Particle Field */}
      <Points ref={pointsRef} positions={particles} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00d2ff"
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      {/* Ambient Glow */}
      <mesh scale={10}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#00d2ff" transparent opacity={0.02} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};
