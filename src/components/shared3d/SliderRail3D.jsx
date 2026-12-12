import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';

/**
 * Thanh trượt / ray đo 3D có vạch chia tương tác trực tiếp.
 * Hỗ trợ kéo con chạy theo trục X cục bộ và tạm khóa OrbitControls khi đang kéo.
 */
export default function SliderRail3D({
  position = [0, 0.08, 0.3],
  length = 3.2,
  minVal = 0,
  maxVal = 120,
  value = 30,
  unit = 'cm',
  step = 0.5,
  tickStep = 5,
  majorTickStep = 20,
  label = 'Con chạy đo vị trí',
  carriageColor = '#2563eb',
  onChange,
  onDragStateChange,
}) {
  const groupRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);

  const clampedVal = Math.min(maxVal, Math.max(minVal, value));
  const ratio = maxVal === minVal ? 0 : (clampedVal - minVal) / (maxVal - minVal);
  const carriageX = (ratio - 0.5) * length;

  const snapValue = (raw) => {
    const bounded = Math.min(maxVal, Math.max(minVal, raw));
    if (!step || step <= 0) return bounded;
    const stepped = Math.round((bounded - minVal) / step) * step + minVal;
    return Number(Math.min(maxVal, Math.max(minVal, stepped)).toFixed(3));
  };

  const updateFromWorldPoint = (worldPoint) => {
    if (!groupRef.current || !onChange) return;
    const localPoint = groupRef.current.worldToLocal(worldPoint.clone());
    const t = Math.min(1, Math.max(0, localPoint.x / length + 0.5));
    const nextVal = snapValue(minVal + t * (maxVal - minVal));
    onChange(nextVal);
  };

  useEffect(() => {
    if (!dragging) return undefined;
    const handlePointerUp = () => {
      setDragging(false);
      document.body.style.cursor = 'auto';
      if (onDragStateChange) onDragStateChange(false);
    };
    window.addEventListener('pointerup', handlePointerUp);
    return () => window.removeEventListener('pointerup', handlePointerUp);
  }, [dragging, onDragStateChange]);

  const ticks = useMemo(() => {
    const items = [];
    const span = maxVal - minVal;
    if (span <= 0 || tickStep <= 0) return items;
    const count = Math.floor(span / tickStep);
    for (let i = 0; i <= count; i += 1) {
      const val = minVal + i * tickStep;
      const x = ((val - minVal) / span - 0.5) * length;
      const isMajor = Math.abs((val - minVal) % majorTickStep) < 1e-6;
      items.push({ x, val, isMajor });
    }
    return items;
  }, [minVal, maxVal, tickStep, majorTickStep, length]);

  return (
    <group ref={groupRef} position={position}>
      {/* Gối đỡ hai đầu ray */}
      <mesh position={[-length / 2 - 0.06, -0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.12, 0.14, 0.24]} />
        <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.5} />
      </mesh>
      <mesh position={[length / 2 + 0.06, -0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.12, 0.14, 0.24]} />
        <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.5} />
      </mesh>

      {/* Thân thanh ray chính */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[length + 0.08, 0.036, 0.16]} />
        <meshStandardMaterial color="#64748b" roughness={0.38} metalness={0.62} />
      </mesh>

      {/* Dải thước chia vạch mặt trước ray */}
      <mesh position={[0, 0.02, 0.042]}>
        <boxGeometry args={[length, 0.004, 0.065]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.1} />
      </mesh>

      {ticks.map((t, idx) => (
        <mesh key={idx} position={[t.x, 0.023, t.isMajor ? 0.042 : 0.05]}>
          <boxGeometry args={[0.006, 0.003, t.isMajor ? 0.052 : 0.03]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      ))}

      {/* Vùng bấm trực tiếp lên ray để nhảy tới vị trí */}
      <mesh
        position={[0, 0.03, 0]}
        onPointerDown={(e) => {
          e.stopPropagation();
          updateFromWorldPoint(e.point);
        }}
      >
        <boxGeometry args={[length, 0.04, 0.18]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Con chạy tương tác */}
      <group position={[carriageX, 0.045, 0]}>
        <mesh
          castShadow
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'grab';
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHovered(false);
            if (!dragging) document.body.style.cursor = 'auto';
          }}
          onPointerDown={(e) => {
            e.stopPropagation();
            setDragging(true);
            document.body.style.cursor = 'grabbing';
            if (onDragStateChange) onDragStateChange(true);
          }}
        >
          <boxGeometry args={[0.16, 0.08, 0.21]} />
          <meshStandardMaterial
            color={carriageColor}
            emissive={dragging || hovered ? carriageColor : '#000000'}
            emissiveIntensity={dragging ? 0.45 : hovered ? 0.25 : 0}
            roughness={0.35}
            metalness={0.25}
          />
        </mesh>

        {/* Kim chỉ thị vạch thước */}
        <mesh position={[0, -0.02, 0.11]}>
          <boxGeometry args={[0.012, 0.04, 0.025]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>

        {/* Tay cầm núm vặn trên con chạy */}
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.028, 0.034, 0.06, 16]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.3} metalness={0.7} />
        </mesh>

        {/* Nhãn tọa độ hiện tại */}
        <Html position={[0, 0.17, 0]} center distanceFactor={5.2} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded border border-slate-600 bg-slate-950/90 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300 shadow">
            {label}: {clampedVal} {unit}
          </div>
        </Html>
      </group>

      {/* Mặt phẳng vô hình bắt sự kiện kéo chuột mượt trên không gian 3D */}
      {dragging && (
        <mesh
          position={[0, 0.05, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          onPointerMove={(e) => {
            e.stopPropagation();
            updateFromWorldPoint(e.point);
          }}
          onPointerUp={(e) => {
            e.stopPropagation();
            setDragging(false);
            document.body.style.cursor = 'auto';
            if (onDragStateChange) onDragStateChange(false);
          }}
        >
          <planeGeometry args={[16, 10]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      )}
    </group>
  );
}
