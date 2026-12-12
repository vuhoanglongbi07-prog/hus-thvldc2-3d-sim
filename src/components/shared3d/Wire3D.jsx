import React, { useEffect, useMemo, useState } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Kiểm tra và đẩy điểm điều khiển ra ngoài hộp avoidZone để dây không xuyên thiết bị/bàn.
 */
function resolvePointAgainstZones(point, avoidZones = [], clearance = 0.06, minY = 0.03) {
  const out = point.clone();
  if (out.y < minY) out.y = minY;

  for (let i = 0; i < avoidZones.length; i += 1) {
    const zone = avoidZones[i];
    if (!zone || !zone.min || !zone.max) continue;
    const [minX, minYBox, minZ] = zone.min;
    const [maxX, maxYBox, maxZ] = zone.max;

    const insideX = out.x >= minX - clearance && out.x <= maxX + clearance;
    const insideY = out.y >= minYBox - clearance && out.y <= maxYBox + clearance;
    const insideZ = out.z >= minZ - clearance && out.z <= maxZ + clearance;

    if (insideX && insideY && insideZ) {
      // Ưu tiên nâng dây vòng qua nóc thiết bị nếu gần mặt trên, hoặc đẩy ra phía trước/sau
      const liftTop = maxYBox + clearance;
      const distTop = Math.abs(liftTop - out.y);
      const distFront = Math.abs(maxZ + clearance - out.z);
      const distBack = Math.abs(out.z - (minZ - clearance));

      if (distTop <= distFront && distTop <= distBack) {
        out.y = liftTop;
      } else if (distFront <= distBack) {
        out.z = maxZ + clearance;
      } else {
        out.z = minZ - clearance;
      }
    }
  }
  return out;
}

/**
 * Dây nối 3D cong rủ tự nhiên (CatmullRomCurve3 + TubeGeometry).
 * Tránh xuyên mặt bàn/vật thể; hỗ trợ hover/click xem thông tin đầu-cuối-màu-vai trò và tháo dây.
 */
export default function Wire3D({
  id,
  fromPos = [0, 0, 0],
  toPos = [1, 0, 0],
  fromLabel = '',
  toLabel = '',
  color = '#dc2626',
  role = 'Dây nối mạch đo',
  radius = 0.015,
  sag = 0.14,
  liftHeight = 0.14,
  tableTopY = 0.018,
  avoidZones = [],
  isSelected = false,
  isFaulty = false,
  onSelect,
  onRemove,
}) {
  const [hovered, setHovered] = useState(false);

  const { geometry, midPoint, startDir, endDir } = useMemo(() => {
    const start = new THREE.Vector3(...fromPos);
    const end = new THREE.Vector3(...toPos);
    const dist = start.distanceTo(end);

    const p0 = new THREE.Vector3(start.x, start.y + 0.068, start.z);
    const p4 = new THREE.Vector3(end.x, end.y + 0.068, end.z);

    const p1 = resolvePointAgainstZones(
      new THREE.Vector3(start.x, start.y + liftHeight, start.z),
      avoidZones,
      0.05,
      tableTopY
    );
    const p3 = resolvePointAgainstZones(
      new THREE.Vector3(end.x, end.y + liftHeight, end.z),
      avoidZones,
      0.05,
      tableTopY
    );

    const rawMid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    const naturalSag = Math.min(0.26, Math.max(0.05, dist * sag));
    rawMid.y = Math.max(tableTopY + radius + 0.015, Math.min(start.y, end.y) + 0.12 - naturalSag);
    // Đẩy nhẹ ra phía trước theo trục z nếu hai điểm nằm dọc trục x để dây tách khỏi thân máy
    if (Math.abs(start.z - end.z) < 0.08 && dist > 0.6) {
      rawMid.z += 0.14;
    }

    const p2 = resolvePointAgainstZones(rawMid, avoidZones, 0.06, tableTopY + radius + 0.01);

    const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3, p4], false, 'catmullrom', 0.45);
    const tubeGeo = new THREE.TubeGeometry(curve, 44, radius, 12, false);

    return {
      geometry: tubeGeo,
      midPoint: curve.getPoint(0.5),
      startDir: p0,
      endDir: p4,
    };
  }, [fromPos, toPos, avoidZones, liftHeight, sag, tableTopY, radius]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const displayColor = isFaulty ? '#f97316' : color;
  const emissive = isSelected ? '#facc15' : hovered ? '#ffffff' : isFaulty ? '#ea580c' : '#000000';
  const emissiveIntensity = isSelected ? 0.45 : hovered ? 0.28 : isFaulty ? 0.35 : 0;

  return (
    <group>
      {/* Thân dây */}
      <mesh
        geometry={geometry}
        castShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (onSelect) onSelect(id);
        }}
      >
        <meshStandardMaterial
          color={displayColor}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          roughness={0.45}
          metalness={0.12}
        />
      </mesh>

      {/* Đầu phích cắm tại cọc đầu */}
      <mesh position={[startDir.x, startDir.y, startDir.z]} castShadow>
        <cylinderGeometry args={[radius * 1.45, radius * 1.35, 0.055, 14]} />
        <meshStandardMaterial color={displayColor} roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Đầu phích cắm tại cọc cuối */}
      <mesh position={[endDir.x, endDir.y, endDir.z]} castShadow>
        <cylinderGeometry args={[radius * 1.45, radius * 1.35, 0.055, 14]} />
        <meshStandardMaterial color={displayColor} roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Thẻ thông tin đầu-cuối-màu-vai trò khi hover hoặc chọn */}
      {(hovered || isSelected) && (
        <Html position={[midPoint.x, midPoint.y + 0.18, midPoint.z]} center distanceFactor={5.2}>
          <div className="min-w-[190px] rounded-lg border border-slate-600 bg-slate-950/95 px-2.5 py-2 text-xs text-slate-100 shadow-xl backdrop-blur">
            <div className="flex items-center justify-between gap-2 font-semibold">
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full border border-white/40"
                  style={{ backgroundColor: displayColor }}
                />
                {fromLabel || 'Đầu A'} → {toLabel || 'Đầu B'}
              </span>
              {isFaulty && (
                <span className="rounded bg-orange-500/20 px-1.5 py-0.5 text-[10px] text-orange-300">
                  Sai chốt
                </span>
              )}
            </div>
            <p className="mt-1 text-[11px] text-slate-300">{role}</p>
            {onRemove && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(id);
                }}
                className="mt-2 w-full cursor-pointer rounded bg-red-600/90 px-2 py-1 text-[11px] font-medium text-white transition hover:bg-red-500"
              >
                Tháo dây này
              </button>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}
