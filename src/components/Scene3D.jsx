import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

function ParallaxGroup({ children }) {
  const group = useRef();
  const { pointer } = useThree();

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.35, 0.04);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.25, 0.04);
  });

  return <group ref={group}>{children}</group>;
}

function GlassCore({ isLight }) {
  const coreRef = useRef();
  const shellRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.04);
    }
    if (shellRef.current) {
      shellRef.current.rotation.y = t * 0.12;
      shellRef.current.rotation.x = Math.sin(t * 0.08) * 0.1;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
      <group>
        <mesh ref={coreRef}>
          <sphereGeometry args={[0.55, 64, 64]} />
          <meshStandardMaterial
            color={isLight ? '#8b5cf6' : '#a78bfa'}
            emissive={isLight ? '#6d28d9' : '#5b21b6'}
            emissiveIntensity={isLight ? 0.6 : 0.8}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>

        <mesh ref={shellRef}>
          <sphereGeometry args={[1.15, 64, 64]} />
          <meshPhysicalMaterial
            color={isLight ? '#ede9fe' : '#c4b5fd'}
            metalness={0.05}
            roughness={0.05}
            transmission={0.92}
            thickness={1.2}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.85}
          />
        </mesh>
      </group>
    </Float>
  );
}

function OrbitRings({ isLight }) {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.18;
      ring1.current.rotation.z = t * 0.12;
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.15;
      ring2.current.rotation.x = Math.PI / 4 + t * 0.1;
    }
    if (ring3.current) {
      ring3.current.rotation.x = -Math.PI / 6;
      ring3.current.rotation.z = t * 0.08;
    }
  });

  const ringMaterial = (color, opacity = 0.35) => (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={0.3}
      transparent
      opacity={opacity}
      side={THREE.DoubleSide}
    />
  );

  return (
    <group>
      <mesh ref={ring1}>
        <torusGeometry args={[1.85, 0.008, 16, 120]} />
        {ringMaterial(isLight ? '#8b5cf6' : '#a78bfa', 0.4)}
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[2.35, 0.006, 16, 120]} />
        {ringMaterial(isLight ? '#fb7185' : '#f472b6', 0.3)}
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[2.9, 0.004, 16, 120]} />
        {ringMaterial(isLight ? '#c4b5fd' : '#6b7280', 0.2)}
      </mesh>
    </group>
  );
}

function OrbitNodes({ count = 8, isLight }) {
  const group = useRef();

  const nodes = useMemo(() => {
    const c1 = isLight ? '#8b5cf6' : '#a78bfa';
    const c2 = isLight ? '#fb7185' : '#f472b6';
    return Array.from({ length: count }, (_, i) => ({
      radius: 2.0 + (i % 3) * 0.45,
      speed: 0.15 + (i % 4) * 0.04,
      offset: (i / count) * Math.PI * 2,
      tilt: (i % 3) * 0.4 - 0.4,
      size: 0.04 + (i % 2) * 0.02,
      color: i % 2 === 0 ? c1 : c2,
    }));
  }, [count, isLight]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!group.current) return;

    group.current.children.forEach((child, i) => {
      const node = nodes[i];
      const angle = t * node.speed + node.offset;
      child.position.x = Math.cos(angle) * node.radius;
      child.position.z = Math.sin(angle) * node.radius;
      child.position.y = Math.sin(angle * 2 + node.offset) * 0.35 + Math.sin(node.tilt) * 0.2;
    });
  });

  return (
    <group ref={group}>
      {nodes.map((node, i) => (
        <mesh key={i}>
          <sphereGeometry args={[node.size, 16, 16]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={0.8}
            roughness={0.1}
            metalness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function ConnectionWeb({ isLight }) {
  const lineRef = useRef();

  const geometry = useMemo(() => {
    const points = [];
    const segments = 6;
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const r = 2.1;
      points.push(new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle * 2) * 0.3, Math.sin(angle) * r));
    }
    points.push(points[0].clone());
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.rotation.y = state.clock.elapsedTime * 0.06;
    }
  });

  return (
    <line ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color={isLight ? '#8b5cf6' : '#a78bfa'} transparent opacity={0.12} />
    </line>
  );
}

export default function Scene3D() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const fogColor = isLight ? '#faf8f5' : '#13111c';

  return (
    <>
      <fog attach="fog" args={[fogColor, 10, 28]} />

      <ambientLight intensity={isLight ? 0.8 : 0.4} />
      <directionalLight position={[5, 5, 5]} intensity={isLight ? 1.2 : 0.8} color="#ffffff" />
      <pointLight position={[4, 2, 4]} intensity={isLight ? 0.8 : 1.2} color={isLight ? '#8b5cf6' : '#a78bfa'} />
      <pointLight position={[-4, -2, -3]} intensity={isLight ? 0.6 : 1} color={isLight ? '#fb7185' : '#f472b6'} />

      <Environment preset={isLight ? 'dawn' : 'night'} />

      <Sparkles
        count={isLight ? 30 : 45}
        scale={[14, 10, 14]}
        size={isLight ? 1 : 1.5}
        speed={0.2}
        opacity={isLight ? 0.3 : 0.4}
        color={isLight ? '#8b5cf6' : '#a78bfa'}
      />

      <ParallaxGroup>
        <GlassCore isLight={isLight} />
        <OrbitRings isLight={isLight} />
        <OrbitNodes isLight={isLight} />
        <ConnectionWeb isLight={isLight} />
      </ParallaxGroup>
    </>
  );
}
