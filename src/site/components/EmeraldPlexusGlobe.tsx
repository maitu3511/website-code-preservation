import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Globe,
  Radio,
  Sparkles,
  Wifi,
  Activity,
  Maximize2,
  Minimize2,
  RefreshCw,
  Zap,
} from 'lucide-react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  isHub?: boolean;
  hubName?: string;
}

interface PulsePacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

interface EmeraldPlexusGlobeProps {
  className?: string;
  height?: number | string;
  showControls?: boolean;
  interactive?: boolean;
}

export const EmeraldPlexusGlobe: React.FC<EmeraldPlexusGlobeProps> = ({
  className = '',
  height = 360,
  showControls = true,
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [activeHub, setActiveHub] = useState<string | null>('Halol HQ (Gujarat)');
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.004);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);

  // Drag interaction state
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const rotYRef = useRef(0);
  const rotXRef = useRef(0.2);
  const targetRotXRef = useRef(0.2);
  const targetRotYRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 360);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate Points on Sphere using Fibonacci distribution
    const numPoints = 135;
    const sphereRadius = Math.min(width, height) * 0.36;
    const points: Point3D[] = [];

    // Named Communication Hubs
    const hubDefinitions = [
      { name: 'Halol HQ (Gujarat)', lat: 22.5, lon: 73.47 },
      { name: 'Silicon Valley', lat: 37, lon: -122 },
      { name: 'London Tech Hub', lat: 51, lon: 0 },
      { name: 'Dubai Global Corridor', lat: 25, lon: 55 },
      { name: 'Singapore Regional Nexus', lat: 1.3, lon: 103.8 },
      { name: 'Tokyo Neural Node', lat: 35.6, lon: 139.6 },
    ];

    // Convert lat/lon to sphere 3D
    const latLonToVector = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return {
        x: -(r * Math.sin(phi) * Math.cos(theta)),
        z: r * Math.sin(phi) * Math.sin(theta),
        y: r * Math.cos(phi),
      };
    };

    hubDefinitions.forEach((hub) => {
      const vec = latLonToVector(hub.lat, hub.lon, sphereRadius);
      points.push({
        x: vec.x,
        y: vec.y,
        z: vec.z,
        baseRadius: 3.5,
        isHub: true,
        hubName: hub.name,
      });
    });

    // Fill the rest with Fibonacci sphere distribution
    const phiAngle = Math.PI * (3 - Math.sqrt(5)); // Golden angle
    for (let i = points.length; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = phiAngle * i;

      points.push({
        x: Math.cos(theta) * radiusAtY * sphereRadius,
        y: y * sphereRadius,
        z: Math.sin(theta) * radiusAtY * sphereRadius,
        baseRadius: Math.random() * 1.5 + 1.2,
      });
    }

    // Precalculate candidate connections (plexus mesh)
    const connections: [number, number][] = [];
    const maxConnectDist = sphereRadius * 0.44;

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dz = points[i].z - points[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxConnectDist) {
          connections.push([i, j]);
        }
      }
    }

    // Active network signal packets traveling along edges
    const packets: PulsePacket[] = [];
    for (let k = 0; k < 14; k++) {
      if (connections.length > 0) {
        const conn = connections[Math.floor(Math.random() * connections.length)];
        packets.push({
          fromIdx: conn[0],
          toIdx: conn[1],
          progress: Math.random(),
          speed: Math.random() * 0.008 + 0.005,
        });
      }
    }

    // Main animation loop
    let pingRadius = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Auto rotation update
      if (isAutoRotating && !isDraggingRef.current) {
        targetRotYRef.current += rotationSpeed;
      }

      // Smooth damping interpolation
      rotYRef.current += (targetRotYRef.current - rotYRef.current) * 0.1;
      rotXRef.current += (targetRotXRef.current - rotXRef.current) * 0.1;

      const cosY = Math.cos(rotYRef.current);
      const sinY = Math.sin(rotYRef.current);
      const cosX = Math.cos(rotXRef.current);
      const sinX = Math.sin(rotXRef.current);

      const cx = width / 2;
      const cy = height / 2;
      const focalLength = sphereRadius * 2.8;

      // Project all 3D points
      interface ProjectedPoint {
        px: number;
        py: number;
        scale: number;
        z: number;
        orig: Point3D;
        idx: number;
      }

      const projected: ProjectedPoint[] = [];

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        // Rotate around Y axis
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;

        // Rotate around X axis
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        // Perspective projection
        const scale = focalLength / (focalLength + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        projected.push({
          px,
          py,
          scale,
          z: z2,
          orig: p,
          idx: i,
        });
      }

      // Draw subtle dark-grey latitude/longitude background arcs
      ctx.save();
      ctx.strokeStyle = 'rgba(75, 85, 99, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius * 0.98, 0, Math.PI * 2);
      ctx.stroke();

      // Soft equator ellipse
      ctx.beginPath();
      ctx.ellipse(cx, cy, sphereRadius * 0.98, sphereRadius * 0.3 * Math.abs(cosX), rotYRef.current * 0.2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.12)';
      ctx.stroke();
      ctx.restore();

      // Draw Interconnecting Plexus Lines
      ctx.save();
      for (let c = 0; c < connections.length; c++) {
        const [i1, i2] = connections[c];
        const p1 = projected[i1];
        const p2 = projected[i2];

        // Depth sorting factor: lines on front hemisphere are brighter
        const avgZ = (p1.z + p2.z) / 2;
        const normZ = (avgZ + sphereRadius) / (sphereRadius * 2); // 0 (back) to 1 (front)

        if (normZ > 0.1) {
          const alpha = Math.pow(normZ, 2.2) * 0.45;
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);

          // Emerald gradient line
          const lineGrad = ctx.createLinearGradient(p1.px, p1.py, p2.px, p2.py);
          lineGrad.addColorStop(0, `rgba(16, 185, 129, ${alpha * 0.8})`);
          lineGrad.addColorStop(0.5, `rgba(52, 211, 153, ${alpha})`);
          lineGrad.addColorStop(1, `rgba(16, 185, 129, ${alpha * 0.8})`);

          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = Math.max(0.6, normZ * 1.4);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Animate and Draw Traveling Data Signal Packets
      ctx.save();
      for (let k = 0; k < packets.length; k++) {
        const pkt = packets[k];
        pkt.progress += pkt.speed;
        if (pkt.progress > 1) {
          pkt.progress = 0;
          if (connections.length > 0) {
            const nextConn = connections[Math.floor(Math.random() * connections.length)];
            pkt.fromIdx = nextConn[0];
            pkt.toIdx = nextConn[1];
          }
        }

        const p1 = projected[pkt.fromIdx];
        const p2 = projected[pkt.toIdx];

        if (p1 && p2) {
          const avgZ = (p1.z + p2.z) / 2;
          if (avgZ > -sphereRadius * 0.2) {
            const pktX = p1.px + (p2.px - p1.px) * pkt.progress;
            const pktY = p1.py + (p2.py - p1.py) * pkt.progress;

            ctx.beginPath();
            ctx.arc(pktX, pktY, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = '#6EE7B7';
            ctx.shadowColor = '#10B981';
            ctx.shadowBlur = 8;
            ctx.fill();
          }
        }
      }
      ctx.restore();

      // Draw Glowing Dots & Hub Beacons (Back-to-front rendering)
      projected.sort((a, b) => a.z - b.z);

      pingRadius = (pingRadius + 0.12) % 18;

      for (let i = 0; i < projected.length; i++) {
        const item = projected[i];
        const { px, py, scale, z, orig } = item;
        const normZ = (z + sphereRadius) / (sphereRadius * 2); // 0 (back) to 1 (front)

        const isFront = normZ > 0.45;
        const pointRadius = orig.baseRadius * scale * (0.6 + normZ * 0.7);

        ctx.save();
        if (orig.isHub) {
          // Major Communication Hub
          const isFrontHub = normZ > 0.35;
          const hubAlpha = isFrontHub ? 1 : 0.4;

          // Pulse Ping Ring
          if (isFrontHub) {
            ctx.beginPath();
            ctx.arc(px, py, pointRadius + pingRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - pingRadius / 18) * 0.6})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }

          // Hub Core Dot
          ctx.beginPath();
          ctx.arc(px, py, pointRadius * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = '#34D399';
          ctx.shadowColor = '#10B981';
          ctx.shadowBlur = 12;
          ctx.fill();

          // Hub Inner Center
          ctx.beginPath();
          ctx.arc(px, py, pointRadius * 0.7, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();

          // Hub Label (Only front hemisphere)
          if (isFrontHub && orig.hubName) {
            ctx.font = '600 10px monospace';
            ctx.fillStyle = 'rgba(167, 243, 208, 0.9)';
            ctx.shadowColor = 'rgba(0,0,0,0.8)';
            ctx.shadowBlur = 4;
            ctx.fillText(orig.hubName, px + 8, py + 3);
          }
        } else {
          // Regular Mesh Dot
          ctx.beginPath();
          ctx.arc(px, py, Math.max(0.8, pointRadius), 0, Math.PI * 2);

          if (isFront) {
            // Glowing Emerald
            ctx.fillStyle = `rgba(52, 211, 153, ${Math.min(1, normZ * 1.2)})`;
            ctx.shadowColor = '#10B981';
            ctx.shadowBlur = normZ > 0.7 ? 7 : 3;
          } else {
            // Dim dark-grey/emerald back dot
            ctx.fillStyle = `rgba(75, 85, 99, ${0.15 + normZ * 0.25})`;
          }
          ctx.fill();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [rotationSpeed, isAutoRotating]);

  // Mouse & Touch Drag Interaction Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!interactive) return;
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!interactive || !isDraggingRef.current) return;
    const deltaX = e.clientX - lastMousePosRef.current.x;
    const deltaY = e.clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };

    targetRotYRef.current += deltaX * 0.008;
    targetRotXRef.current = Math.max(-0.8, Math.min(0.8, targetRotXRef.current + deltaY * 0.008));
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!interactive || e.touches.length === 0) return;
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!interactive || !isDraggingRef.current || e.touches.length === 0) return;
    const deltaX = e.touches[0].clientX - lastMousePosRef.current.x;
    const deltaY = e.touches[0].clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };

    targetRotYRef.current += deltaX * 0.008;
    targetRotXRef.current = Math.max(-0.8, Math.min(0.8, targetRotXRef.current + deltaY * 0.008));
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        isDraggingRef.current = false;
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full rounded-3xl overflow-hidden bg-[#0A0E10] border border-[#10B981]/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] select-none cursor-grab active:cursor-grabbing ${className}`}
      style={{ minHeight: typeof height === 'number' ? `${height}px` : height }}
    >
      {/* Dark Minimalist Background with Soft Emerald Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.12)_0%,_rgba(10,14,16,0.85)_65%,_#070A0C_100%)] pointer-events-none" />

      {/* Subtle Grid Lines in Dark Grey Tones */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(75, 85, 99, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(75, 85, 99, 0.2) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ambient Core Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#10B981]/15 rounded-full blur-[90px] pointer-events-none" />

      {/* HTML5 3D Projection Canvas */}
      <canvas
        ref={canvasRef}
        className="relative z-10 w-full h-full block"
        style={{ display: 'block' }}
      />

      {/* Top HUD: Futuristic Communication Network Status */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#11181C]/90 backdrop-blur-md border border-[#10B981]/40 shadow-lg">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[10px] font-mono tracking-wider font-bold text-[#6EE7B7] uppercase">
            Plexus Network • Active 24/7
          </span>
        </div>

        {/* Global Telemetry Node Count */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#11181C]/80 backdrop-blur-xs border border-white/10 text-[10px] font-mono text-slate-300">
          <Activity className="w-3 h-3 text-[#10B981]" />
          <span>135 Nodes • 6 Intercontinental Hubs</span>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* Network Metrics */}
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#141B1F]/90 border border-[#10B981]/25">
            <span className="text-slate-500">Latency:</span>
            <span className="text-emerald-400 font-bold">&lt; 18ms</span>
          </div>
          <div className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#141B1F]/90 border border-white/10">
            <span className="text-slate-500">Packet Synapse:</span>
            <span className="text-slate-200">100% Verified</span>
          </div>
        </div>

        {/* Interactive Controls (Pointer Events Enabled) */}
        {showControls && (
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              onClick={() => setIsAutoRotating(!isAutoRotating)}
              className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold transition-all border flex items-center gap-1.5 cursor-pointer ${
                isAutoRotating
                  ? 'bg-[#10B981]/20 border-[#10B981] text-[#6EE7B7]'
                  : 'bg-[#141B1F] border-slate-700 text-slate-400 hover:text-white'
              }`}
              title="Toggle Auto-Rotation"
            >
              <RefreshCw className={`w-2.5 h-2.5 ${isAutoRotating ? 'animate-spin' : ''}`} />
              <span>{isAutoRotating ? 'Rotating' : 'Paused'}</span>
            </button>

            <span className="text-[9px] font-mono text-slate-500 hidden sm:inline">
              Drag to Orbit 3D
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
