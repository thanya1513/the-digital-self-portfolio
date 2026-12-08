import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function HolographicPortalGroup({ reducedMotion }) {
  const outerRing = useRef();
  const innerRing = useRef();
  const coreMesh = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (outerRing.current) {
      outerRing.current.rotation.z += delta * 0.14;
      outerRing.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.18;
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.22;
      innerRing.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.3) * 0.22;
    }
    if (coreMesh.current) {
      coreMesh.current.rotation.y += delta * 0.18;
      coreMesh.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group position={[2.2, 0.2, -2.5]}>
      {/* Outer Holographic Portal Torus */}
      <mesh ref={outerRing}>
        <torusGeometry args={[2.55, 0.025, 16, 96]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#2563EB"
          emissiveIntensity={1.2}
          roughness={0.25}
        />
      </mesh>

      {/* Inner Violet Orbital Ring */}
      <mesh ref={innerRing} rotation={[0.45, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.02, 16, 80]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={1.1}
          roughness={0.3}
        />
      </mesh>

      {/* Architectural Wireframe Core */}
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={reducedMotion ? 0 : 0.45}>
        <mesh ref={coreMesh}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#2563EB"
            emissive="#38BDF8"
            emissiveIntensity={0.55}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

function DeepSpaceParticles({ count, reducedMotion }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.018;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#38BDF8"
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function UniverseScene({ isMobile, reducedMotion }) {
  const particleCount = isMobile ? 120 : 320;

  return (
    <div className="universe-canvas-wrap" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 4, 5]} intensity={1.4} color="#38BDF8" />
        <pointLight position={[-6, -3, 3]} intensity={1.1} color="#8B5CF6" />

        <DeepSpaceParticles count={particleCount} reducedMotion={reducedMotion} />

        {!isMobile && (
          <Sparkles
            count={reducedMotion ? 16 : 45}
            scale={[14, 9, 6]}
            size={1.8}
            speed={reducedMotion ? 0 : 0.35}
            color="#8B5CF6"
            opacity={0.5}
          />
        )}

        <HolographicPortalGroup reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
