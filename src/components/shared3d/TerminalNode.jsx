import React, { useState } from 'react';
import { Html } from '@react-three/drei';

/**
 * Cọc / chốt / cổng kết nối 3D (Banana jack / Binding post).
 * Hỗ trợ click chọn để nối dây, hover xem nhãn & cực tính.
 */
export default function TerminalNode({
  terminalId,
  label,
  position = [0, 0, 0],
  color = '#dc2626',
  polarity = 'signal',
  isSelected = false,
  isConnected = false,
  isHighlighted = false,
  showLabel = true,
  onSelect,
  onHover,
}) {
  const [hovered, setHovered] = useState(false);

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
    if (onHover) onHover(terminalId, true);
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
    if (onHover) onHover(terminalId, false);
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (onSelect) onSelect(terminalId);
  };

  const ringColor = isSelected
    ? '#facc15'
    : isHighlighted
    ? '#38bdf8'
    : hovered
    ? '#f8fafc'
    : color;

  const emissiveIntensity = isSelected ? 0.8 : isHighlighted || hovered ? 0.45 : 0.08;

  return (
    <group position={position}>
      {/* Vòng đế cách điện */}
      <mesh
        position={[0, 0.012, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
        castShadow
      >
        <cylinderGeometry args={[0.048, 0.054, 0.024, 20]} />
        <meshStandardMaterial color="#0f172a" roughness={0.6} metalness={0.15} />
      </mesh>

      {/* Thân cọc màu phân biệt cực tính */}
      <mesh
        position={[0, 0.045, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
        castShadow
      >
        <cylinderGeometry args={[0.036, 0.04, 0.048, 20]} />
        <meshStandardMaterial
          color={color}
          emissive={ringColor}
          emissiveIntensity={emissiveIntensity}
          roughness={0.35}
          metalness={0.25}
        />
      </mesh>

      {/* Lõi đồng bên trong lỗ cắm */}
      <mesh
        position={[0, 0.072, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <cylinderGeometry args={[0.018, 0.018, 0.018, 16]} />
        <meshStandardMaterial color="#eab308" roughness={0.25} metalness={0.85} />
      </mesh>

      {/* Vòng sáng báo trạng thái đang chọn / sẵn sàng ghép */}
      {(isSelected || hovered || isHighlighted) && (
        <mesh position={[0, 0.022, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.056, 0.074, 24]} />
          <meshBasicMaterial color={ringColor} transparent opacity={0.9} />
        </mesh>
      )}

      {/* Chấm báo đã cắm dây */}
      {isConnected && (
        <mesh position={[0.045, 0.07, 0]}>
          <sphereGeometry args={[0.012, 12, 12]} />
          <meshBasicMaterial color="#22c55e" />
        </mesh>
      )}

      {/* Nhãn định danh chốt */}
      {(showLabel || hovered || isSelected) && (
        <Html
          position={[0, 0.145, 0]}
          center
          distanceFactor={5.2}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`whitespace-nowrap rounded px-1.5 py-0.5 text-[11px] font-semibold tracking-tight shadow-md border ${
              isSelected
                ? 'bg-amber-400 text-slate-950 border-amber-200'
                : hovered
                ? 'bg-slate-900 text-white border-sky-400'
                : 'bg-slate-900/90 text-slate-100 border-slate-600/80'
            }`}
          >
            {label}
            {hovered && polarity ? ` (${polarity})` : ''}
          </div>
        </Html>
      )}
    </group>
  );
}
