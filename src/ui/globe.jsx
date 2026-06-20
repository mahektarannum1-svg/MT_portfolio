import React, { useEffect, useRef, useState } from 'react';

// Helper to convert lat/lng to 3D coordinates on a sphere of a given radius
function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  return {
    x: -(radius * Math.sin(phi) * Math.sin(theta)),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.cos(theta),
  };
}

export function World({ data = [], globeConfig = {} }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = canvas.width = 450;
    let height = canvas.height = 450;

    const radius = 150;
    const points = [];

    // Generate base globe dots (grid pattern)
    const numLat = 18;
    const numLon = 28;
    for (let i = 0; i < numLat; i++) {
      const lat = (i / (numLat - 1)) * 180 - 90;
      for (let j = 0; j < numLon; j++) {
        const lon = (j / numLon) * 360 - 180;
        
        // Skip some dots to make it look like continents/less uniform if desired
        // For a clean grid, we keep all
        const pos = latLngToVector3(lat, lon, radius);
        points.push(pos);
      }
    }

    let autoAngleY = 0;
    const autoSpeed = globeConfig.autoRotateSpeed || 0.5;

    const rotateX = (p, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y1 = p.y * cos - p.z * sin;
      const z1 = p.y * sin + p.z * cos;
      return { x: p.x, y: y1, z: z1 };
    };

    const rotateY = (p, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x1 = p.x * cos - p.z * sin;
      const z1 = p.x * sin + p.z * cos;
      return { x: x1, y: p.y, z: z1 };
    };

    let arcTime = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Glow behind the globe
      const bgGrad = ctx.createRadialGradient(cx, cy, radius * 0.4, cx, cy, radius * 1.2);
      bgGrad.addColorStop(0, 'rgba(0, 210, 255, 0.08)');
      bgGrad.addColorStop(0.5, 'rgba(58, 123, 213, 0.03)');
      bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.2, 0, Math.PI * 2);
      ctx.fillStyle = bgGrad;
      ctx.fill();

      // Determine rotation angles combining drag and auto-rotate
      const angleY = currentRotation.current.y + autoAngleY;
      const angleX = currentRotation.current.x;

      if (globeConfig.autoRotate && !isDragging.current) {
        autoAngleY += 0.003 * autoSpeed;
      }

      // Rotate and project points
      const projectedPoints = points.map(p => {
        let r = rotateY(p, angleY);
        r = rotateX(r, angleX);
        return r;
      });

      // Draw background points (z > 0)
      projectedPoints.forEach((p) => {
        if (p.z > 0) {
          const fov = 500;
          const scale = fov / (fov + p.z);
          const sx = cx + p.x * scale;
          const sy = cy + p.y * scale;
          const alpha = (1 - p.z / radius) * 0.15;

          ctx.beginPath();
          ctx.arc(sx, sy, scale * 0.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 210, 255, ${alpha})`;
          ctx.fill();
        }
      });

      // Draw Arcs (Paths)
      arcTime += 0.008;
      data.forEach((arc) => {
        const startPos = latLngToVector3(arc.startLat, arc.startLng, radius);
        const endPos = latLngToVector3(arc.endLat, arc.endLng, radius);

        // Rotate start/end positions
        let sRot = rotateY(startPos, angleY);
        sRot = rotateX(sRot, angleX);

        let eRot = rotateY(endPos, angleY);
        eRot = rotateX(eRot, angleX);

        // Draw only if at least one side is visible (z < 50)
        if (sRot.z < 50 || eRot.z < 50) {
          const fov = 500;

          // Midpoint with height offset (altitude)
          const midX = (sRot.x + eRot.x) / 2;
          const midY = (sRot.y + eRot.y) / 2;
          const midZ = (sRot.z + eRot.z) / 2;

          // Distance between start and end to scale arc altitude
          const dist = Math.sqrt(
            Math.pow(sRot.x - eRot.x, 2) +
            Math.pow(sRot.y - eRot.y, 2) +
            Math.pow(sRot.z - eRot.z, 2)
          );

          const altFactor = 1 + (arc.arcAlt || 0.3) * (dist / radius);
          const ctrlX = midX * altFactor;
          const ctrlY = midY * altFactor;
          const ctrlZ = midZ * altFactor;

          // Perspective projection of points
          const scaleS = fov / (fov + sRot.z);
          const sx = cx + sRot.x * scaleS;
          const sy = cy + sRot.y * scaleS;

          const scaleE = fov / (fov + eRot.z);
          const ex = cx + eRot.x * scaleE;
          const ey = cy + eRot.y * scaleE;

          const scaleC = fov / (fov + ctrlZ);
          const cxCtrl = cx + ctrlX * scaleC;
          const cyCtrl = cy + ctrlY * scaleC;

          // Draw bezier curve
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(cxCtrl, cyCtrl, ex, ey);

          const isFront = sRot.z < 0 && eRot.z < 0;
          const arcAlpha = isFront ? 0.35 : 0.12;
          ctx.strokeStyle = arc.color || 'rgba(0, 210, 255, 0.4)';
          ctx.lineWidth = isFront ? 1.5 : 0.7;
          ctx.stroke();

          // Draw travelling animated particle
          const t = (arcTime + (arc.order || 0) * 0.1) % 1.0;
          
          // Quadratic bezier interpolation formula: B(t) = (1-t)^2 * P0 + 2(1-t)t * P1 + t^2 * P2
          const ptX = Math.pow(1 - t, 2) * sRot.x + 2 * (1 - t) * t * ctrlX + Math.pow(t, 2) * eRot.x;
          const ptY = Math.pow(1 - t, 2) * sRot.y + 2 * (1 - t) * t * ctrlY + Math.pow(t, 2) * eRot.y;
          const ptZ = Math.pow(1 - t, 2) * sRot.z + 2 * (1 - t) * t * ctrlZ + Math.pow(t, 2) * eRot.z;

          const scaleP = fov / (fov + ptZ);
          const px = cx + ptX * scaleP;
          const py = cy + ptY * scaleP;

          const pAlpha = ptZ < 0 ? 0.8 : 0.2;
          ctx.beginPath();
          ctx.arc(px, py, scaleP * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = arc.color || '#00d2ff';
          ctx.shadowBlur = 8;
          ctx.shadowColor = arc.color || '#00d2ff';
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Draw foreground points (z <= 0)
      projectedPoints.forEach((p) => {
        if (p.z <= 0) {
          const fov = 500;
          const scale = fov / (fov + p.z);
          const sx = cx + p.x * scale;
          const sy = cy + p.y * scale;
          const alpha = (1 - p.z / radius) * 0.45;

          ctx.beginPath();
          ctx.arc(sx, sy, scale * 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 210, 255, ${alpha})`;
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [data, globeConfig]);

  // Drag interaction handlers
  const handleMouseDown = (e) => {
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    currentRotation.current = {
      x: currentRotation.current.x + dy * 0.005,
      y: currentRotation.current.y + dx * 0.005,
    };

    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <div 
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="cursor-grab active:cursor-grabbing w-full h-full flex items-center justify-center select-none"
    >
      <canvas ref={canvasRef} className="max-w-full max-h-full block" />
    </div>
  );
}
