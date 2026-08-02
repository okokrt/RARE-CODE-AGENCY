import React, { useEffect, useRef, useState } from 'react';

export const CircuitBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lowPowerMode, setLowPowerMode] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particles and Nodes
    const particleCount = lowPowerMode ? 15 : 35;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      pulse: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    // Circuit grid lines static coordinates
    const circuitLines: Array<{
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      x3: number;
      y3: number;
    }> = [];

    const numLines = lowPowerMode ? 8 : 18;
    for (let i = 0; i < numLines; i++) {
      const startX = Math.random() * width;
      const startY = Math.random() * height;
      const len1 = (Math.random() * 120) + 40;
      const angle = (Math.floor(Math.random() * 4) * Math.PI) / 2; // Right angles
      const midX = startX + Math.cos(angle) * len1;
      const midY = startY + Math.sin(angle) * len1;
      const angle2 = angle + (Math.random() > 0.5 ? Math.PI / 2 : -Math.PI / 2);
      const len2 = (Math.random() * 100) + 30;
      const endX = midX + Math.cos(angle2) * len2;
      const endY = midY + Math.sin(angle2) * len2;

      circuitLines.push({ x1: startX, y1: startY, x2: midX, y2: midY, x3: endX, y3: endY });
    }

    let tick = 0;

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.025)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Circuit Trace Lines
      circuitLines.forEach((line, index) => {
        ctx.beginPath();
        ctx.moveTo(line.x1, line.y1);
        ctx.lineTo(line.x2, line.y2);
        ctx.lineTo(line.x3, line.y3);
        ctx.strokeStyle = index % 2 === 0 ? 'rgba(6, 182, 212, 0.08)' : 'rgba(0, 240, 255, 0.05)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Circuit Node Endpoint
        ctx.beginPath();
        ctx.arc(line.x3, line.y3, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 240, 255, 0.2)';
        ctx.fill();

        // Pulse along circuit trace
        if (!lowPowerMode) {
          const progress = ((tick * 0.008 + index * 0.3) % 1);
          let px = line.x1;
          let py = line.y1;
          if (progress < 0.5) {
            const p1 = progress * 2;
            px = line.x1 + (line.x2 - line.x1) * p1;
            py = line.y1 + (line.y2 - line.y1) * p1;
          } else {
            const p2 = (progress - 0.5) * 2;
            px = line.x2 + (line.x3 - line.x2) * p2;
            py = line.y2 + (line.y3 - line.y2) * p2;
          }

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#00f0ff';
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#00f0ff';
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Update and Draw Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.03;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const currentRadius = p.radius + Math.sin(p.pulse) * 0.5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, currentRadius), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 240, 255, 0.4)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [lowPowerMode]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-24 right-4 pointer-events-auto z-10 hidden md:block">
        <button
          onClick={() => setLowPowerMode(!lowPowerMode)}
          className="text-[10px] font-mono px-2 py-1 rounded bg-slate-900/60 border border-cyan-500/20 text-cyan-400 hover:border-cyan-400 transition-colors"
          title="Toggle Canvas Effects for Low Power / High Performance"
        >
          {lowPowerMode ? '⚡ High Performance Canvas: ON' : '🔋 Eco Battery Saver: OFF'}
        </button>
      </div>
    </div>
  );
};
