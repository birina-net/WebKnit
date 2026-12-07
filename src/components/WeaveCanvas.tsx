import { useEffect, useRef } from 'react';

interface LatticeNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function WeaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;
    let cols = 0;
    let rows = 0;
    let nodes: LatticeNode[] = [];

    const spacing = 46;
    const radius = 250;

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: 0,
      smoothY: 0,
      vx: 0,
      vy: 0,
      active: false,
      energy: 0,
    };

    const buildLattice = () => {
      cols = Math.ceil(width / spacing) + 2;
      rows = Math.ceil(height / spacing) + 2;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      const nextNodes: LatticeNode[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;
          nextNodes.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
          });
        }
      }
      nodes = nextNodes;

      if (!pointer.active) {
        pointer.smoothX = width * 0.62;
        pointer.smoothY = height * 0.42;
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildLattice();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active && !prefersReducedMotion) {
        const prevX = pointer.smoothX;
        const prevY = pointer.smoothY;
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.16;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.16;
        pointer.vx = pointer.smoothX - prevX;
        pointer.vy = pointer.smoothY - prevY;
        const speed = Math.min(1, Math.hypot(pointer.vx, pointer.vy) / 24);
        pointer.energy = Math.max(pointer.energy * 0.94, 0.45 + speed * 0.55);
      } else {
        pointer.energy *= 0.96;
      }

      const px = pointer.smoothX;
      const py = pointer.smoothY;
      const glowRadius = radius * (1 + pointer.energy * 0.25);

      // Visible luminous cursor field
      const aura = ctx.createRadialGradient(px, py, 0, px, py, glowRadius * 1.15);
      aura.addColorStop(0, `rgba(212, 245, 107, ${0.14 + pointer.energy * 0.1})`);
      aura.addColorStop(0.38, `rgba(45, 138, 146, ${0.16 + pointer.energy * 0.12})`);
      aura.addColorStop(1, 'rgba(2, 21, 23, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Update spring-displaced lattice nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!prefersReducedMotion && pointer.active) {
          const dx = node.baseX - px;
          const dy = node.baseY - py;
          const dist = Math.hypot(dx, dy);

          if (dist < radius && dist > 0.001) {
            const falloff = 1 - dist / radius;
            const force = falloff * falloff * 28;
            const targetX = node.baseX + (dx / dist) * force + pointer.vx * falloff * 0.65;
            const targetY = node.baseY + (dy / dist) * force + pointer.vy * falloff * 0.65;
            node.vx += (targetX - node.x) * 0.18;
            node.vy += (targetY - node.y) * 0.18;
          } else {
            node.vx += (node.baseX - node.x) * 0.12;
            node.vy += (node.baseY - node.y) * 0.12;
          }

          node.vx *= 0.78;
          node.vy *= 0.78;
          node.x += node.vx;
          node.y += node.vy;
        } else {
          node.x = node.baseX;
          node.y = node.baseY;
        }
      }

      // Draw woven warp & weft threads illuminated around cursor
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const node = nodes[idx];
          const dist = Math.hypot(node.x - px, node.y - py);
          const proximity = Math.max(0, 1 - dist / glowRadius);

          // Horizontal thread segment
          if (c < cols - 1) {
            const right = nodes[idx + 1];
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(right.x, right.y);
            if (proximity > 0.02) {
              ctx.strokeStyle = `rgba(212, 245, 107, ${(0.08 + proximity * 0.42).toFixed(3)})`;
            } else {
              ctx.strokeStyle = 'rgba(32, 69, 76, 0.24)';
            }
            ctx.stroke();
          }

          // Vertical thread segment
          if (r < rows - 1) {
            const down = nodes[idx + cols];
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(down.x, down.y);
            if (proximity > 0.02) {
              ctx.strokeStyle = `rgba(124, 214, 206, ${(0.08 + proximity * 0.36).toFixed(3)})`;
            } else {
              ctx.strokeStyle = 'rgba(32, 69, 76, 0.22)';
            }
            ctx.stroke();
          }

          // Illuminated intersection node near pointer
          if (proximity > 0.08) {
            const size = 1.2 + proximity * 2.2;
            ctx.fillStyle = `rgba(212, 245, 107, ${(0.25 + proximity * 0.65).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Crisp inner cursor ring
      if (pointer.active && !prefersReducedMotion) {
        ctx.beginPath();
        ctx.arc(px, py, 22 + pointer.energy * 10, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(212, 245, 107, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const tick = () => {
      drawFrame();
      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        if (!pointer.active) {
          pointer.smoothX = pointer.x;
          pointer.smoothY = pointer.y;
        }
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      window.cancelAnimationFrame(animationFrameId);
      drawFrame();
      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame();
    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
