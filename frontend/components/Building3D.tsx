"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

const FLOORS = 14;
const FLOOR_HEIGHT = 0.44;

function Tower({
  offset,
  selectedFloor,
  onSelect,
}: {
  offset: number;
  selectedFloor: number;
  onSelect: (floor: number) => void;
}) {
  return (
    <group position={[offset, 0, 0]}>
      {Array.from({ length: FLOORS }, (_, i) => {
        const floor = i + 1;
        const y = 0.3 + (i * FLOOR_HEIGHT);
        const active = selectedFloor === floor;

        return (
          <group key={floor} position={[0, y, 0]}>
            {/* Floor slab */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[3.1, 0.10, 2.7]} />
              <meshStandardMaterial color="#c6b28c" />
            </mesh>

            {/* Main glass facade */}
            <mesh
              position={[0, 0.19, 1.16]}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(floor);
              }}
            >
              <boxGeometry args={[2.9, 0.30, 0.07]} />
              <meshStandardMaterial
                color={active ? "#f4c66b" : "#477f96"}
                metalness={0.7}
                roughness={0.16}
                emissive={active ? "#c68d35" : "#000000"}
                emissiveIntensity={active ? 0.65 : 0}
              />
            </mesh>

            {/* Window divisions */}
            {[-0.95, -0.32, 0.32, 0.95].map((x) => (
              <mesh key={x} position={[x, 0.19, 1.21]}>
                <boxGeometry args={[0.035, 0.29, 0.025]} />
                <meshStandardMaterial color="#d1c3a5" />
              </mesh>
            ))}

            {/* Balcony floor */}
            <mesh position={[0, 0.06, 1.42]}>
              <boxGeometry args={[2.75, 0.055, 0.48]} />
              <meshStandardMaterial color="#b9a17d" />
            </mesh>

            {/* Balcony front railing */}
            <mesh position={[0, 0.23, 1.64]}>
              <boxGeometry args={[2.7, 0.035, 0.035]} />
              <meshStandardMaterial
                color="#c8d8d9"
                metalness={0.8}
                roughness={0.15}
              />
            </mesh>

            {/* Side facade */}
            <mesh position={[1.57, 0.18, 0]}>
              <boxGeometry args={[0.055, 0.29, 2.3]} />
              <meshStandardMaterial color="#517d91" metalness={0.55} />
            </mesh>
          </group>
        );
      })}

      {/* Roof */}
      <mesh position={[0, 6.55, 0]}>
        <boxGeometry args={[3.35, 0.22, 2.95]} />
        <meshStandardMaterial color="#c7ad7c" />
      </mesh>

      {/* Rooftop structure */}
      <mesh position={[0, 6.85, 0]}>
        <boxGeometry args={[1.6, 0.4, 1.5]} />
        <meshStandardMaterial color="#9c8968" />
      </mesh>
    </group>
  );
}

function Landscape() {
  return (
    <group>
      {/* Connecting landscaped podium */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[9.2, 0.4, 4.4]} />
        <meshStandardMaterial color="#b49a70" />
      </mesh>

      {/* Green garden */}
      <mesh position={[0, 0.17, -1.55]}>
        <boxGeometry args={[8.5, 0.12, 1]} />
        <meshStandardMaterial color="#526d55" />
      </mesh>

      {/* Decorative trees */}
      {[-3.5, -2.7, 2.7, 3.5].map((x) => (
        <group key={x} position={[x, 0.2, -1.5]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
            <meshStandardMaterial color="#79583a" />
          </mesh>

          <mesh position={[0, 1.1, 0]}>
            <sphereGeometry args={[0.42, 12, 12]} />
            <meshStandardMaterial color="#547b59" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Building3D() {
  const [selectedFloor, setSelectedFloor] = useState(5);

  return (
    <div className="w-full">
      <div className="relative h-[600px] overflow-hidden rounded-xl bg-[#101c29]">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{
            position: [12, 10, 16],
            fov: 38,
          }}
        >
          <color attach="background" args={["#101c29"]} />

          <ambientLight intensity={1.5} />

          <directionalLight
            position={[8, 14, 10]}
            intensity={2.8}
            castShadow
          />

          <pointLight
            position={[-5, 8, 5]}
            intensity={35}
            color="#e8c98e"
          />

          <Landscape />

          <Tower
            offset={-2.15}
            selectedFloor={selectedFloor}
            onSelect={setSelectedFloor}
          />

          <Tower
            offset={2.15}
            selectedFloor={selectedFloor}
            onSelect={setSelectedFloor}
          />

          <OrbitControls
            makeDefault
            enableDamping
            dampingFactor={0.06}
            enablePan={false}
            minDistance={9}
            maxDistance={23}
            maxPolarAngle={Math.PI / 2.05}
            minPolarAngle={0.3}
          />
        </Canvas>

        <div className="absolute top-6 left-6 pointer-events-none">
          <p className="text-xs tracking-[0.3em] text-[#d7bd8a]">
            AURELIA RESIDENCES
          </p>

          <h3 className="text-2xl text-white font-serif mt-2">
            The Twin Towers
          </h3>

          <p className="text-xs text-gray-300 mt-2">
            Drag to rotate · Scroll to zoom
          </p>
        </div>
      </div>

      <div className="bg-[#172535] p-6 rounded-b-xl">
        <div className="flex flex-wrap justify-between items-center gap-5">
          <div>
            <p className="text-sm text-[#d7bd8a] tracking-widest">
              SELECTED FLOOR
            </p>

            <h3 className="text-3xl text-white mt-2">
              Level {selectedFloor}
            </h3>

            <p className="text-xs text-gray-400 mt-1">
              {FLOORS} residential levels
            </p>
          </div>

          <div className="flex flex-wrap gap-2 max-w-lg">
            {Array.from({ length: FLOORS }, (_, i) => i + 1).map(
              (floor) => (
                <button
                  key={floor}
                  onClick={() => setSelectedFloor(floor)}
                  className={`w-10 h-10 rounded transition-colors ${
                    selectedFloor === floor
                      ? "bg-[#d7bd8a] text-black"
                      : "bg-[#293c4d] text-white hover:bg-[#536879]"
                  }`}
                >
                  {floor}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}