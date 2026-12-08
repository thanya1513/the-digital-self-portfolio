import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';

function SkillNodeOrb({ category, index, total, selected, onSelect, reducedMotion }) {
  const meshRef = useRef();
  const angle = (index / total) * Math.PI * 2;
  const radius = 2.45;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const y = Math.sin(angle * 2) * 0.45;

  useFrame((_, delta) => {
    if (reducedMotion || !meshRef.current) return;
    meshRef.current.rotation.y += delta * (selected ? 0.9 : 0.45);
    meshRef.current.rotation.x += delta * 0.25;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={reducedMotion ? 0 : 0.35}>
      <group position={[x, y, z]}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(category);
          }}
          scale={selected ? 1.24 : 1}
        >
          <octahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial
            color={category.accent}
            emissive={category.accent}
            emissiveIntensity={selected ? 1.15 : 0.45}
            wireframe={!selected}
            roughness={0.25}
          />
        </mesh>

        <Html distanceFactor={8} position={[0, -0.78, 0]} center>
          <button
            type="button"
            onClick={() => onSelect(category)}
            style={{
              padding: '3px 8px',
              borderRadius: '999px',
              border: `1px solid ${selected ? '#38BDF8' : 'rgba(148,163,184,0.3)'}`,
              background: selected ? 'rgba(37, 99, 235, 0.85)' : 'rgba(8, 11, 24, 0.86)',
              color: '#F8FAFC',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              whiteSpace: 'nowrap',
              cursor: 'pointer',
            }}
          >
            {category.code}
          </button>
        </Html>
      </group>
    </Float>
  );
}

function LabCoreGroup({ categories, selectedId, onSelect, reducedMotion }) {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.14;
  });

  return (
    <group ref={groupRef}>
      {/* Central AI Nucleus */}
      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshStandardMaterial
          color="#2563EB"
          emissive="#38BDF8"
          emissiveIntensity={0.65}
          wireframe
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.45, 0.014, 12, 80]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.35} />
      </mesh>

      {categories.map((cat, idx) => (
        <SkillNodeOrb
          key={cat.id}
          category={cat}
          index={idx}
          total={categories.length}
          selected={selectedId === cat.id}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

export default function TechLabCanvas({ categories, selectedId, onSelect, reducedMotion }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.8, 6.2], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 5, 4]} intensity={1.5} color="#38BDF8" />
      <pointLight position={[-4, -3, -2]} intensity={1.1} color="#8B5CF6" />

      <LabCoreGroup
        categories={categories}
        selectedId={selectedId}
        onSelect={onSelect}
        reducedMotion={reducedMotion}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        maxPolarAngle={Math.PI / 1.7}
        minPolarAngle={Math.PI / 3.2}
      />
    </Canvas>
  );
}
