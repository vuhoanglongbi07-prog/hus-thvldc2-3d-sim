import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';

function createOs5030RearTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 420;
  const ctx = c.getContext('2d');

  // Nền thép sơn tĩnh điện xám đậm mặt sau OS-5030
  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(0, 0, 1024, 420);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 1008, 404);

  // Tiêu đề mặt sau
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('EZ OS-5030 30MHz  •  REAR PANEL (MẶT SAU)', 34, 46);

  // Khe tản nhiệt bên phải (góc nhìn từ phía sau)
  ctx.fillStyle = '#1e293b';
  for (let row = 0; row < 10; row += 1) {
    ctx.fillRect(580, 74 + row * 24, 390, 10);
  }

  // Khung ổ nguồn AC 220V & cầu chì bên dưới trái
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(36, 250, 260, 136);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 250, 260, 136);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 17px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('AC LINE 220V~ 50/60Hz', 166, 280);
  ctx.font = 'bold 15px sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('FUSE 1A / 250V', 166, 370);

  // Khung nổi bật cho cổng Z (EXT BLANKING INPUT — Chốt 31)
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(326, 76, 224, 310);
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 5;
  ctx.strokeRect(326, 76, 224, 310);

  ctx.fillStyle = '#0369a1';
  ctx.fillRect(326, 76, 224, 44);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CHỐT 31 • NGÕ Z', 438, 105);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('Z AXIS INPUT', 438, 148);
  ctx.font = 'bold 15px sans-serif';
  ctx.fillStyle = '#b91c1c';
  ctx.fillText('EXT BLANKING INPUT', 438, 174);

  // Vòng đánh dấu vị trí giắc BNC cổng Z
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(438, 236, 34, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('+5V / TTL BLANK', 438, 294);
  ctx.fillText('Điều chế / Ngắt tia sáng', 438, 318);
  ctx.fillText('GND (Vỏ ngoài)', 438, 368);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Mặt sau 3D chuẩn cho dao động ký EZ OS-5030 30MHz (dùng chung cho Lab06, Lab08, Lab09).
 * Gồm tấm panel in CanvasTexture + cổng BNC 3D Ngõ Z (EXT BLANKING INPUT — chốt 31) + cọc GND + ổ nguồn AC.
 */
export default function Os5030RearPanel3D({
  width = 1.44,
  height = 0.56,
  depth = 1.32,
  zConnected = false,
  onSelectZ,
}) {
  const rearTex = useMemo(() => createOs5030RearTexture(), []);
  useEffect(() => () => rearTex.dispose(), [rearTex]);

  const zPlane = -depth / 2 - 0.004;
  // Tọa độ cục bộ của cổng BNC Z (tương ứng tâm vòng tròn x=438/1024, y=236/420 trên mặt sau xoay π quanh Y)
  const zJackX = (0.5 - 438 / 1024) * (width * 0.96);
  const zJackY = (0.5 - 236 / 420) * (height * 0.92);
  const gndY = (0.5 - 344 / 420) * (height * 0.92);
  const acX = (0.5 - 166 / 1024) * (width * 0.96);
  const acY = (0.5 - 322 / 420) * (height * 0.92);
  const scaleRef = width / 1.44;

  return (
    <group>
      {/* Tấm mặt sau CanvasTexture */}
      <mesh position={[0, 0, zPlane]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[width * 0.96, height * 0.92]} />
        <meshStandardMaterial map={rearTex} roughness={0.5} />
      </mesh>

      {/* Cổng BNC 3D: Ngõ Z (EXT BLANKING INPUT — Chốt 31) */}
      <group
        position={[zJackX, zJackY, zPlane - 0.028 * scaleRef]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          if (typeof onSelectZ === 'function') onSelectZ();
        }}
      >
        {/* Vòng chỉ thị trạng thái kết nối Z */}
        <mesh position={[0, -0.02 * scaleRef, 0]}>
          <cylinderGeometry args={[0.044 * scaleRef, 0.044 * scaleRef, 0.012 * scaleRef, 20]} />
          <meshStandardMaterial
            color={zConnected ? '#22c55e' : '#0284c7'}
            emissive={zConnected ? '#16a34a' : '#0369a1'}
            emissiveIntensity={zConnected ? 0.85 : 0.35}
          />
        </mesh>
        {/* Thân ren kim loại BNC */}
        <mesh castShadow>
          <cylinderGeometry args={[0.032 * scaleRef, 0.035 * scaleRef, 0.062 * scaleRef, 20]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.88} roughness={0.2} />
        </mesh>
        {/* Lõi cách điện & chân đồng trung tâm */}
        <mesh position={[0, 0.03 * scaleRef, 0]}>
          <cylinderGeometry args={[0.018 * scaleRef, 0.018 * scaleRef, 0.012 * scaleRef, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.035 * scaleRef, 0]}>
          <cylinderGeometry args={[0.006 * scaleRef, 0.006 * scaleRef, 0.018 * scaleRef, 12]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.18} />
        </mesh>
        {/* Đầu phích cắm BNC + cổ nhựa giảm gập dây khi đang cắm dây vào cổng Z */}
        {zConnected && (
          <group position={[0, 0.056 * scaleRef, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.038 * scaleRef, 0.038 * scaleRef, 0.052 * scaleRef, 18]} />
              <meshStandardMaterial color="#1e293b" metalness={0.35} roughness={0.4} />
            </mesh>
            <mesh position={[0, 0.042 * scaleRef, 0]} castShadow>
              <cylinderGeometry args={[0.022 * scaleRef, 0.03 * scaleRef, 0.042 * scaleRef, 16]} />
              <meshStandardMaterial color="#0ea5e9" roughness={0.38} />
            </mesh>
          </group>
        )}
      </group>

      {/* Chốt nối đất GND phía dưới cổng Z */}
      <mesh
        position={[zJackX, gndY, zPlane - 0.018 * scaleRef]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          if (typeof onSelectZ === 'function') onSelectZ();
        }}
      >
        <cylinderGeometry args={[0.018 * scaleRef, 0.02 * scaleRef, 0.036 * scaleRef, 14]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} />
      </mesh>

      {/* Ổ cắm nguồn AC IEC phía sau */}
      <mesh position={[acX, acY, zPlane - 0.012 * scaleRef]}>
        <boxGeometry args={[0.14 * scaleRef, 0.09 * scaleRef, 0.024 * scaleRef]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>
    </group>
  );
}
