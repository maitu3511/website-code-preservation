import React, { useEffect, useRef } from 'react';

// Precision 3D Vector Math for Interactive Holographic Astrolabe
interface Point3D {
  x: number;
  y: number;
  z: number;
}

export const ContactHeroAnimation: React.FC<{ className?: string }> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Interactive mouse orientation
    const mouse = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      active: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      // Normalized coordinates from -1 to 1
      mouse.targetX = ((e.clientX - rect.left) / width - 0.5) * 2;
      mouse.targetY = ((e.clientY - rect.top) / height - 0.5) * 2;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
      mouse.active = false;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // 3D Polyhedron Geometries: Golden Ratio Icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices: Point3D[] = [
      { x: -1, y: phi, z: 0 },
      { x: 1, y: phi, z: 0 },
      { x: -1, y: -phi, z: 0 },
      { x: 1, y: -phi, z: 0 },
      { x: 0, y: -1, z: phi },
      { x: 0, y: 1, z: phi },
      { x: 0, y: -1, z: -phi },
      { x: 0, y: 1, z: -phi },
      { x: phi, y: 0, z: -1 },
      { x: phi, y: 0, z: 1 },
      { x: -phi, y: 0, z: -1 },
      { x: -phi, y: 0, z: 1 },
    ];

    // Normalize vertices to unit sphere
    const icosahedronVertices = rawVertices.map((v) => {
      const len = Math.hypot(v.x, v.y, v.z);
      return { x: v.x / len, y: v.y / len, z: v.z / len };
    });

    // Triangular faces / edges of icosahedron
    const edges: [number, number][] = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
      [4, 5], [5, 9], [9, 1], [1, 8], [8, 7],
      [7, 6], [6, 10], [10, 2], [2, 11], [11, 4],
    ];

    // Astrolabe Telemetry Coordinates & Gateway indicators
    const telemetryItems = [
      { text: 'HQ: 23.0225° N, 72.5714° E', xRatio: 0.12, yRatio: 0.26 },
      { text: 'GLOBAL GATEWAY: ACTIVE', xRatio: 0.82, yRatio: 0.28 },
      { text: 'ENCRYPTION: 256-BIT TLS 1.3', xRatio: 0.14, yRatio: 0.78 },
      { text: 'TRANSMISSION: READY', xRatio: 0.84, yRatio: 0.76 },
    ];

    let rotX = 0.3;
    let rotY = 0.2;
    let rotZ = 0;
    let sweepAngle = 0;
    let time = 0;

    // 3D rotation projection helper
    const project = (
      p: Point3D,
      cx: number,
      cy: number,
      scale: number,
      rx: number,
      ry: number,
      rz: number
    ): { x: number; y: number; z: number; scaleFactor: number } => {
      // Rotation Y
      let cos = Math.cos(ry);
      let sin = Math.sin(ry);
      const x1 = p.x * cos + p.z * sin;
      const y1 = p.y;
      const z1 = -p.x * sin + p.z * cos;

      // Rotation X
      cos = Math.cos(rx);
      sin = Math.sin(rx);
      const x2 = x1;
      const y2 = y1 * cos - z1 * sin;
      const z2 = y1 * sin + z1 * cos;

      // Rotation Z
      cos = Math.cos(rz);
      sin = Math.sin(rz);
      const x3 = x2 * cos - y2 * sin;
      const y3 = x2 * sin + y2 * cos;
      const z3 = z2;

      // Perspective projection
      const cameraDistance = 3.5;
      const scaleFactor = cameraDistance / (cameraDistance + z3);
      return {
        x: cx + x3 * scale * scaleFactor,
        y: cy + y3 * scale * scaleFactor,
        z: z3,
        scaleFactor,
      };
    };

    const render = () => {
      time += 0.015;
      sweepAngle = (sweepAngle + 0.012) % (Math.PI * 2);

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      // Dynamic rotation rates
      rotX += 0.003 + mouse.y * 0.008;
      rotY += 0.005 + mouse.x * 0.008;
      rotZ = time * 0.15;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const baseRadius = Math.min(width, height) * 0.38;

      // 1. Futuristic Astrolabe Outer Dial & Degree Compass
      ctx.save();
      ctx.translate(cx, cy);

      // Outer Compass Ring
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 1.15, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(30, 95, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Precision Compass Degree Ticks
      const tickCount = 72;
      for (let i = 0; i < tickCount; i++) {
        const angle = (i * Math.PI * 2) / tickCount;
        const isMajor = i % 9 === 0;
        const isMedium = i % 3 === 0;
        const tickLength = isMajor ? 10 : isMedium ? 6 : 3;
        const r1 = baseRadius * 1.15;
        const r2 = r1 - tickLength;

        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        ctx.beginPath();
        ctx.moveTo(cos * r1, sin * r1);
        ctx.lineTo(cos * r2, sin * r2);
        ctx.strokeStyle = isMajor
          ? 'rgba(124, 58, 237, 0.45)'
          : isMedium
          ? 'rgba(30, 95, 255, 0.25)'
          : 'rgba(212, 175, 55, 0.2)';
        ctx.lineWidth = isMajor ? 1.4 : 0.8;
        ctx.stroke();

        // Degree Labels on major cardinal ticks
        if (isMajor && width > 640) {
          const deg = i * 5;
          ctx.save();
          ctx.font = '8px monospace';
          ctx.fillStyle = 'rgba(124, 58, 237, 0.5)';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${deg}°`, cos * (r1 + 12), sin * (r1 + 12));
          ctx.restore();
        }
      }

      // Optical Laser Radar Sweep Cone
      const sweepGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, baseRadius * 1.15);
      sweepGrad.addColorStop(0, 'rgba(30, 95, 255, 0.08)');
      sweepGrad.addColorStop(0.7, 'rgba(139, 47, 232, 0.04)');
      sweepGrad.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, baseRadius * 1.15, sweepAngle - 0.4, sweepAngle);
      ctx.closePath();
      ctx.fillStyle = sweepGrad;
      ctx.fill();

      // Sharp sweeping beam line
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(sweepAngle) * baseRadius * 1.15, Math.sin(sweepAngle) * baseRadius * 1.15);
      ctx.strokeStyle = 'rgba(30, 95, 255, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.shadowColor = '#1E5FFF';
      ctx.shadowBlur = 6;
      ctx.stroke();

      ctx.restore();

      // 2. Three Concentric 3D Gyroscope Rings rotating in 3-axis space
      const ringConfigs = [
        { radius: baseRadius * 0.95, rx: rotX * 0.7, ry: rotY, rz: rotZ * 0.5, color: '#1E5FFF', alpha: 0.45 },
        { radius: baseRadius * 0.75, rx: -rotX, ry: rotY * 1.2, rz: -rotZ * 0.8, color: '#8B2FE8', alpha: 0.5 },
        { radius: baseRadius * 0.55, rx: rotX * 1.4, ry: -rotY * 0.8, rz: rotZ * 1.2, color: '#D4AF37', alpha: 0.55 },
      ];

      ringConfigs.forEach((ring, rIdx) => {
        ctx.save();
        ctx.beginPath();
        const segments = 64;
        let firstPoint: { x: number; y: number } | null = null;

        for (let s = 0; s <= segments; s++) {
          const theta = (s * Math.PI * 2) / segments;
          const p3: Point3D = {
            x: Math.cos(theta),
            y: 0,
            z: Math.sin(theta),
          };

          const proj = project(p3, cx, cy, ring.radius, ring.rx, ring.ry, ring.rz);
          if (s === 0) {
            ctx.moveTo(proj.x, proj.y);
            firstPoint = { x: proj.x, y: proj.y };
          } else {
            ctx.lineTo(proj.x, proj.y);
          }

          // Small jewel orbit nodes on the ring
          if (s % 16 === 0) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, 2.5 * proj.scaleFactor, 0, Math.PI * 2);
            ctx.fillStyle = ring.color;
            ctx.globalAlpha = ring.alpha * proj.scaleFactor;
            ctx.shadowColor = ring.color;
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.restore();
          }
        }

        if (firstPoint) ctx.lineTo(firstPoint.x, firstPoint.y);

        ctx.strokeStyle = ring.color;
        ctx.globalAlpha = ring.alpha;
        ctx.lineWidth = rIdx === 1 ? 1.6 : 1.1;
        ctx.stroke();
        ctx.restore();
      });

      // 3. Central 3D Sacred Geometry Icosahedron
      const coreScale = baseRadius * 0.35;
      const projectedVertices = icosahedronVertices.map((v) =>
        project(v, cx, cy, coreScale, rotX * 1.2, rotY * 1.2, rotZ)
      );

      // Draw Polyhedron Wireframe Edges
      edges.forEach(([iA, iB]) => {
        const vA = projectedVertices[iA];
        const vB = projectedVertices[iB];
        if (!vA || !vB) return;

        // Depth-based brightness
        const avgZ = (vA.z + vB.z) / 2;
        const depthAlpha = Math.max(0.12, (avgZ + 1.2) / 2.4 * 0.55);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(vA.x, vA.y);
        ctx.lineTo(vB.x, vB.y);

        const edgeGrad = ctx.createLinearGradient(vA.x, vA.y, vB.x, vB.y);
        edgeGrad.addColorStop(0, '#1E5FFF');
        edgeGrad.addColorStop(0.5, '#8B2FE8');
        edgeGrad.addColorStop(1, '#D4AF37');

        ctx.strokeStyle = edgeGrad;
        ctx.globalAlpha = depthAlpha;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      });

      // Draw Polyhedron Vertices
      projectedVertices.forEach((v) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(v.x, v.y, 2.2 * v.scaleFactor, 0, Math.PI * 2);
        ctx.fillStyle = '#1E5FFF';
        ctx.globalAlpha = Math.max(0.2, (v.z + 1.2) / 2.4 * 0.85);
        ctx.shadowColor = '#1E5FFF';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();
      });

      // 4. Precision Telemetry Badges in the Corners (Visible on tablets & desktop)
      if (width > 768) {
        telemetryItems.forEach((item, idx) => {
          const itemX = width * item.xRatio;
          const itemY = height * item.yRatio;

          ctx.save();
          ctx.font = '9px "JetBrains Mono", Menlo, Consolas, monospace';
          ctx.fillStyle = idx % 2 === 0 ? 'rgba(30, 95, 255, 0.45)' : 'rgba(124, 58, 237, 0.45)';
          ctx.fillText(`+ [${item.text}]`, itemX, itemY);

          // Small reticle corner tick
          ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(itemX - 8, itemY - 4);
          ctx.lineTo(itemX - 8, itemY + 4);
          ctx.moveTo(itemX - 12, itemY);
          ctx.lineTo(itemX - 4, itemY);
          ctx.stroke();

          ctx.restore();
        });
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-auto overflow-hidden ${className}`}
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
