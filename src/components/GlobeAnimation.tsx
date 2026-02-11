import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";
import * as THREE from "three";

// Simplified continent outlines as lat/lng coordinate pairs
const continentData: [number, number][][] = [
  // Africa
  [[-5,36],[10,30],[15,32],[25,32],[30,30],[35,32],[37,10],[40,3],[42,45],[35,40],[30,35],[20,38],[15,40],[10,36],[5,38],[0,40],[-5,36]],
  // Europe
  [[36,0],[40,-5],[45,0],[48,2],[50,5],[52,5],[55,10],[58,15],[60,25],[55,28],[50,30],[48,35],[45,28],[42,30],[40,25],[36,25],[36,0]],
  // Asia
  [[40,45],[45,40],[50,40],[55,45],[60,55],[65,70],[70,75],[65,90],[60,100],[55,110],[50,120],[45,130],[40,135],[35,140],[30,130],[25,120],[20,110],[15,100],[10,105],[5,100],[10,80],[15,75],[20,70],[25,60],[30,50],[35,45],[40,45]],
  // North America
  [[15,-90],[20,-100],[25,-100],[30,-95],[35,-90],[40,-85],[45,-75],[50,-65],[55,-60],[60,-65],[65,-70],[70,-100],[65,-120],[60,-140],[55,-160],[50,-130],[45,-125],[40,-120],[35,-120],[30,-115],[25,-110],[20,-105],[15,-90]],
  // South America
  [[-5,-80],[-5,-75],[0,-50],[5,-35],[-5,-35],[-10,-37],[-15,-40],[-20,-40],[-25,-45],[-30,-50],[-35,-55],[-40,-65],[-45,-70],[-50,-75],[-55,-70],[-50,-65],[-45,-65],[-40,-60],[-35,-55],[-25,-50],[-20,-45],[-15,-45],[-10,-50],[-5,-80]],
  // Australia
  [[-12,130],[-15,125],[-20,115],[-25,114],[-30,115],[-35,117],[-37,140],[-35,148],[-30,153],[-25,153],[-20,148],[-15,145],[-12,142],[-12,130]],
];

function latLngToVec3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

const GlobeMesh = () => {
  const groupRef = useRef<THREE.Group>(null);

  const { continentPoints, continentLines, dotPositions, connectionLines } = useMemo(() => {
    const radius = 2.02;
    const points: number[] = [];
    const lines: number[] = [];

    // Generate continent outlines
    for (const continent of continentData) {
      for (let i = 0; i < continent.length; i++) {
        const [lat, lng] = continent[i];
        const p = latLngToVec3(lat, lng, radius);
        points.push(...p);

        if (i < continent.length - 1) {
          const [lat2, lng2] = continent[i + 1];
          const p2 = latLngToVec3(lat2, lng2, radius);
          // Interpolate between points for smoother lines
          const steps = 5;
          for (let s = 0; s < steps; s++) {
            const t1 = s / steps;
            const t2 = (s + 1) / steps;
            const a = [
              p[0] + (p2[0] - p[0]) * t1,
              p[1] + (p2[1] - p[1]) * t1,
              p[2] + (p2[2] - p[2]) * t1,
            ];
            const b = [
              p[0] + (p2[0] - p[0]) * t2,
              p[1] + (p2[1] - p[1]) * t2,
              p[2] + (p2[2] - p[2]) * t2,
            ];
            // Normalize to sphere surface
            const lenA = Math.sqrt(a[0] ** 2 + a[1] ** 2 + a[2] ** 2);
            const lenB = Math.sqrt(b[0] ** 2 + b[1] ** 2 + b[2] ** 2);
            lines.push(
              (a[0] / lenA) * radius, (a[1] / lenA) * radius, (a[2] / lenA) * radius,
              (b[0] / lenB) * radius, (b[1] / lenB) * radius, (b[2] / lenB) * radius,
            );
          }
        }
      }
    }

    // Scatter dots on continents for a "data network" feel
    const dots: number[] = [];
    const connections: number[] = [];
    const dotList: [number, number, number][] = [];

    for (const continent of continentData) {
      // Place dots along continent edges
      for (let i = 0; i < continent.length - 1; i++) {
        const [lat1, lng1] = continent[i];
        const [lat2, lng2] = continent[i + 1];
        for (let t = 0; t < 1; t += 0.5) {
          const lat = lat1 + (lat2 - lat1) * t;
          const lng = lng1 + (lng2 - lng1) * t;
          const p = latLngToVec3(lat, lng, radius + 0.01);
          dots.push(...p);
          dotList.push(p);
        }
      }
    }

    // Connect nearby dots
    const threshold = 1.0;
    for (let i = 0; i < dotList.length; i++) {
      for (let j = i + 1; j < dotList.length; j++) {
        const dx = dotList[i][0] - dotList[j][0];
        const dy = dotList[i][1] - dotList[j][1];
        const dz = dotList[i][2] - dotList[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < threshold && dist > 0.3) {
          connections.push(...dotList[i], ...dotList[j]);
        }
      }
    }

    return {
      continentPoints: new Float32Array(points),
      continentLines: new Float32Array(lines),
      dotPositions: new Float32Array(dots),
      connectionLines: new Float32Array(connections),
    };
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Base sphere wireframe */}
      <Sphere args={[2, 64, 64]}>
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.04} />
      </Sphere>

      {/* Inner glow sphere */}
      <Sphere args={[1.96, 32, 32]}>
        <meshBasicMaterial color="#1e3a5f" transparent opacity={0.25} />
      </Sphere>

      {/* Continent outline lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[continentLines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#60a5fa" transparent opacity={0.7} />
      </lineSegments>

      {/* Continent key points */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[continentPoints, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#93c5fd" size={0.06} transparent opacity={0.9} sizeAttenuation />
      </points>

      {/* Network dots */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dotPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#38bdf8" size={0.04} transparent opacity={0.7} sizeAttenuation />
      </points>

      {/* Network connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[connectionLines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.12} />
      </lineSegments>
    </group>
  );
};

export const GlobeAnimation = () => {
  return (
    <div className="w-full h-[500px] md:h-[600px] relative">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <GlobeMesh />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI}
          minPolarAngle={0}
        />
      </Canvas>

      {/* Glow effect overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
      </div>
    </div>
  );
};
