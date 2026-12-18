
import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Float,
} from "@react-three/drei";

const Building = () => {
  const floors = useMemo(() => Array.from({ length: 12 }, (_, i) => i), []);

  return (
    <group position={[0, -2.5, 0]}>
      {/* Main Building */}
      <mesh position={[0, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 8, 2.8]} />
        <meshStandardMaterial color="#e8e4dc" roughness={0.65} />
      </mesh>

      {/* Floor Slabs and Windows */}
      {floors.map((floor) => {
        const y = floor * 0.65 + 0.45;

        return (
          <group key={floor} position={[0, y, 0]}>
            {/* Front Windows */}
            {[-1.15, 0, 1.15].map((x) => (
              <mesh
                key={x}
                position={[x, 0, 1.415]}
                castShadow
              >
                <boxGeometry args={[0.85, 0.45, 0.025]} />
                <meshStandardMaterial
                  color="#7295a6"
                  metalness={0.35}
                  roughness={0.2}
                />
              </mesh>
            ))}

            {/* Balcony */}
            <mesh
              position={[0, -0.22, 1.85]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[3.7, 0.12, 0.85]} />
              <meshStandardMaterial color="#d4c9b8" />
            </mesh>

            {/* Balcony Glass Railing */}
            <mesh position={[0, -0.02, 2.25]}>
              <boxGeometry args={[3.55, 0.35, 0.035]} />
              <meshPhysicalMaterial
                color="#b7d6dc"
                transparent
                opacity={0.45}
                roughness={0.1}
                metalness={0.1}
              />
            </mesh>

            {/* Side Windows */}
            {[-0.8, 0.8].map((z) => (
              <mesh
                key={z}
                position={[1.765, 0, z]}
              >
                <boxGeometry args={[0.025, 0.45, 0.65]} />
                <meshStandardMaterial color="#7896a5" />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* Vertical Architectural Columns */}
      {[-1.72, 1.72].map((x) => (
        <mesh key={x} position={[x, 4, 1.44]}>
          <boxGeometry args={[0.12, 8.1, 0.12]} />
          <meshStandardMaterial color="#c0a98a" />
        </mesh>
      ))}

      {/* Rooftop */}
      <mesh position={[0, 8.2, 0]} castShadow>
        <boxGeometry args={[3.9, 0.35, 3.2]} />
        <meshStandardMaterial color="#b79b78" />
      </mesh>

      {/* Rooftop Penthouse */}
      <mesh position={[0, 8.65, 0]}>
        <boxGeometry args={[1.8, 0.65, 1.8]} />
        <meshStandardMaterial color="#e8e4dc" />
      </mesh>

      {/* Entrance */}
      <mesh position={[0, -0.85, 1.42]}>
        <boxGeometry args={[1.1, 1.4, 0.08]} />
        <meshStandardMaterial color="#4c6371" />
      </mesh>

      {/* Building Base */}
      <mesh position={[0, -1.35, 0]}>
        <boxGeometry args={[4.5, 0.5, 3.8]} />
        <meshStandardMaterial color="#a99b88" />
      </mesh>
    </group>
  );
};

const Tree = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.7, 0]} castShadow>
      <cylinderGeometry args={[0.08, 0.12, 1.4, 8]} />
      <meshStandardMaterial color="#795b43" />
    </mesh>

    <mesh position={[0, 1.7, 0]} castShadow>
      <sphereGeometry args={[0.75, 16, 16]} />
      <meshStandardMaterial color="#547e63" roughness={0.9} />
    </mesh>

    <mesh position={[0.35, 1.55, 0.2]}>
      <sphereGeometry args={[0.45, 12, 12]} />
      <meshStandardMaterial color="#759879" roughness={0.9} />
    </mesh>
  </group>
);

const Scene = () => {
  return (
    <>
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[8, 12, 8]}
        intensity={2.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <Environment preset="city" />

      <Float speed={1} rotationIntensity={0.03} floatIntensity={0.08}>
        <Building />
      </Float>

      {/* Ground */}
      <mesh
        position={[0, -4, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#d5d3ca" roughness={1} />
      </mesh>

      {/* Garden */}
      <Tree position={[-3.5, -4, 0]} scale={0.9} />
      <Tree position={[3.5, -4, -0.5]} scale={1.1} />
      <Tree position={[-3.8, -4, -2]} scale={0.7} />
      <Tree position={[3.8, -4, -2]} scale={0.8} />

      <ContactShadows
        position={[0, -3.96, 0]}
        opacity={0.4}
        scale={12}
        blur={2}
        far={5}
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom
        minDistance={8}
        maxDistance={16}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </>
  );
};

const Project3DModel = () => {
  return (
    <Canvas
      shadows
      camera={{
        position: [10, 7, 11],
        fov: 35,
      }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene />
    </Canvas>
  );
};

export default Project3DModel;
