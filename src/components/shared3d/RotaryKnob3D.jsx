import React, { useEffect, useRef, useState } from 'react';
import { Html } from '@react-three/drei';

/**
 * Núm xoay 3D tương tác (biến trở, chỉnh tần số, nguồn áp, công tắc chuyển thang).
 * Hỗ trợ kéo ngang trên không gian 3D (tạm khóa OrbitControls) hoặc cuộn bánh xe chuột trên núm.
 */
export default function RotaryKnob3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  radius = 0.085,
  height = 0.065,
  min = 0,
  max = 100,
  step = 1,
  value = 50,
  unit = '',
  label = 'Núm chỉnh',
  color = '#334155',
  accentColor = '#38bdf8',
  onChange,
  onDragStateChange,
}) {
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, startVal: value });

  const clamped = Math.min(max, Math.max(min, value));
  const norm = max === min ? 0 : (clamped - min) / (max - min);
  // Góc quay từ -135 deg đến +135 deg quanh trục Y cục bộ
  const angleRad = ((135 - norm * 270) * Math.PI) / 180;

  const snap = (raw) => {
    const bounded = Math.min(max, Math.max(min, raw));
    if (!step || step <= 0) return bounded;
    const stepped = Math.round((bounded - min) / step) * step + min;
    return Number(Math.min(max, Math.max(min, stepped)).toFixed(4));
  };

  useEffect(() => {
    if (!dragging) return undefined;

    const handleMove = (e) => {
      if (!onChange) return;
      const dx = e.clientX - dragStartRef.current.x;
      const span = max - min;
      const nextVal = snap(dragStartRef.current.startVal + (dx / 160) * span);
      onChange(nextVal);
    };

    const handleUp = () => {
      setDragging(false);
      document.body.style.cursor = 'auto';
      if (onDragStateChange) onDragStateChange(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [dragging, min, max, step, onChange, onDragStateChange]);

  const handleWheel = (e) => {
    if (!onChange) return;
    e.stopPropagation();
    const dir = e.deltaY < 0 ? 1 : -1;
    onChange(snap(clamped + dir * (step || (max - min) / 20)));
  };

  return (
    <group position={position} rotation={rotation}>
      {/* Đế vạch chia mặt dưới */}
      <mesh position={[0, 0.004, 0]} receiveShadow>
        <cylinderGeometry args={[radius * 1.24, radius * 1.28, 0.008, 24]} />
        <meshStandardMaterial color="#0f172a" roughness={0.6} />
      </mesh>

      {/* Thân núm xoay */}
      <group rotation={[0, angleRad, 0]}>
        <mesh
          position={[0, height / 2 + 0.008, 0]}
          castShadow
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            if (!dragging) document.body.style.cursor = 'ew-resize';
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHovered(false);
            if (!dragging) document.body.style.cursor = 'auto';
          }}
          onPointerDown={(e) => {
            e.stopPropagation();
            dragStartRef.current = { x: e.clientX, startVal: clamped };
            setDragging(true);
            document.body.style.cursor = 'grabbing';
            if (onDragStateChange) onDragStateChange(true);
          }}
          onWheel={handleWheel}
        >
          <cylinderGeometry args={[radius * 0.9, radius, height, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={dragging || hovered ? accentColor : '#000000'}
            emissiveIntensity={dragging ? 0.35 : hovered ? 0.18 : 0}
            roughness={0.38}
            metalness={0.35}
          />
        </mesh>

        {/* Vạch chỉ thị trên mặt núm */}
        <mesh position={[0, height + 0.01, -radius * 0.45]}>
          <boxGeometry args={[radius * 0.16, 0.006, radius * 0.68]} />
          <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.25} />
        </mesh>
      </group>

      {(hovered || dragging) && (
        <Html position={[0, height + 0.09, 0]} center distanceFactor={5.2} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded border border-slate-600 bg-slate-950/95 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300 shadow">
            {label}: {clamped}
            {unit ? ` ${unit}` : ''}
          </div>
        </Html>
      )}
    </group>
  );
}
