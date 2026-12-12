import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Mặt bàn thí nghiệm 3D dùng chung (mặt trên của bàn nằm tại y = 0).
 * Tích hợp ánh sáng phòng lab, thước tham chiếu, lưới chia ô và OrbitControls + Camera Presets.
 */
export default function LabBench({
  width = 8.4,
  depth = 4.6,
  thickness = 0.14,
  showGrid = true,
  showRuler = true,
  controlsEnabled = true,
  activePreset = null,
  onPresetSettled,
  children,
}) {
  const controlsRef = useRef(null);
  const { camera } = useThree();

  const transitionRef = useRef({
    active: false,
    position: new THREE.Vector3(0, 3.6, 5.4),
    target: new THREE.Vector3(0, 0.35, 0),
  });

  useEffect(() => {
    if (!activePreset || !activePreset.position) return;
    transitionRef.current = {
      active: true,
      position: new THREE.Vector3(...activePreset.position),
      target: new THREE.Vector3(...(activePreset.target || [0, 0.35, 0])),
    };
  }, [activePreset]);

  useFrame((_, delta) => {
    const tr = transitionRef.current;
    if (!tr.active || !controlsRef.current) return;

    const alpha = Math.min(1, delta * 6.5);
    camera.position.lerp(tr.position, alpha);
    controlsRef.current.target.lerp(tr.target, alpha);
    controlsRef.current.update();

    const posDone = camera.position.distanceTo(tr.position) < 0.025;
    const tgtDone = controlsRef.current.target.distanceTo(tr.target) < 0.025;
    if (posDone && tgtDone) {
      camera.position.copy(tr.position);
      controlsRef.current.target.copy(tr.target);
      controlsRef.current.update();
      tr.active = false;
      if (onPresetSettled) onPresetSettled();
    }
  });

  const rulerTicks = useMemo(() => {
    const list = [];
    const span = width - 0.8;
    const count = Math.floor(span / 0.1);
    const startX = -span / 2;
    for (let i = 0; i <= count; i += 1) {
      const x = startX + i * 0.1;
      const isMajor = i % 5 === 0;
      list.push({ x, isMajor, index: i });
    }
    return list;
  }, [width]);

  const legOffsets = useMemo(
    () => [
      [-width / 2 + 0.35, -thickness - 0.8, -depth / 2 + 0.35],
      [width / 2 - 0.35, -thickness - 0.8, -depth / 2 + 0.35],
      [-width / 2 + 0.35, -thickness - 0.8, depth / 2 - 0.35],
      [width / 2 - 0.35, -thickness - 0.8, depth / 2 - 0.35],
    ],
    [width, depth, thickness]
  );

  return (
    <group>
      {/* Hệ thống chiếu sáng phòng thí nghiệm */}
      <color attach="background" args={['#0b1120']} />
      <fog attach="fog" args={['#0b1120', 12, 26]} />
      <ambientLight intensity={0.58} />
      <hemisphereLight args={['#e2e8f0', '#1e293b', 0.45]} />
      <directionalLight
        position={[4.5, 7.5, 5.2]}
        intensity={1.25}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-4.5, 3.5, -3.5]} intensity={0.4} color="#93c5fd" />

      {/* Mặt bàn chính (mặt trên tại y = 0) */}
      <mesh position={[0, -thickness / 2, 0]} receiveShadow>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color="#1f2937" roughness={0.62} metalness={0.14} />
      </mesh>

      {/* Tấm lót cao su chống tĩnh điện trên mặt bàn */}
      <mesh position={[0, 0.002, 0]} receiveShadow>
        <boxGeometry args={[width - 0.24, 0.004, depth - 0.24]} />
        <meshStandardMaterial color="#162032" roughness={0.82} metalness={0.05} />
      </mesh>

      {/* Viền bàn kim loại */}
      <mesh position={[0, -thickness / 2, depth / 2 + 0.015]}>
        <boxGeometry args={[width + 0.04, thickness + 0.01, 0.03]} />
        <meshStandardMaterial color="#475569" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, -thickness / 2, -depth / 2 - 0.015]}>
        <boxGeometry args={[width + 0.04, thickness + 0.01, 0.03]} />
        <meshStandardMaterial color="#475569" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Chân bàn thép */}
      {legOffsets.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <boxGeometry args={[0.14, 1.6, 0.14]} />
          <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.6} />
        </mesh>
      ))}

      {/* Sàn phòng lab */}
      <mesh position={[0, -thickness - 1.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#070b14" roughness={0.92} />
      </mesh>

      {/* Lưới chia ô tham chiếu */}
      {showGrid && (
        <gridHelper
          args={[Math.max(width - 0.3, depth - 0.3), 24, '#334155', '#1e293b']}
          position={[0, 0.006, 0]}
        />
      )}

      {/* Thước tham chiếu dọc mép trước mặt bàn */}
      {showRuler && (
        <group position={[0, 0.007, depth / 2 - 0.22]}>
          <mesh receiveShadow>
            <boxGeometry args={[width - 0.7, 0.006, 0.14]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.4} metalness={0.25} />
          </mesh>
          {rulerTicks.map((tick) => (
            <mesh
              key={tick.index}
              position={[tick.x, 0.004, tick.isMajor ? -0.025 : -0.04]}
            >
              <boxGeometry args={[0.006, 0.003, tick.isMajor ? 0.075 : 0.042]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
          ))}
        </group>
      )}

      {/* Thiết bị và linh kiện đặt trên mặt bàn */}
      <group>{children}</group>

      {/* Điều khiển góc nhìn OrbitControls */}
      <OrbitControls
        ref={controlsRef}
        enabled={controlsEnabled}
        enableDamping
        dampingFactor={0.08}
        minDistance={1.4}
        maxDistance={11}
        maxPolarAngle={Math.PI / 2 - 0.04}
        onStart={() => {
          transitionRef.current.active = false;
        }}
      />
    </group>
  );
}
