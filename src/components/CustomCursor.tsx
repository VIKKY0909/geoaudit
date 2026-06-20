import React, { useEffect, useRef, useState } from 'react';

// Configuration constants for absolute luxury performance
const TRAIL_LENGTH = 45; // Generous length for luxurious, sweeping smoke wisps
const PARTICLE_COUNT = 30; // Pre-allocated particles for atmospheric vapor spark dust
const JET_STREAM_COUNT = 3; // Parallel fluid streams to create volumetric, wispy gas tendrils

interface FluidPathNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  alpha: number;
}

interface VaporDust {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Core Mouse Position Tracking (Decoupled from standard state to avoid re-renders)
  const mouseRef = useRef({
    // Mouse target actual location
    x: -200,
    y: -200,
    // Smooth trailing lead indicator for crisp pointing feedback
    leadX: -200,
    leadY: -200,
    // Snap/Magnetic status parameters
    snapTarget: null as HTMLElement | null,
    snapX: 0,
    snapY: 0,
    isSnapping: false,
    // Motion velocities
    vx: 0,
    vy: 0,
    lastX: -200,
    lastY: -200,
  });

  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Pre-allocated object pools for rendering optimization (zero garbage collection overhead)
  const nodesRef = useRef<FluidPathNode[]>([]);
  const dustRef = useRef<VaporDust[]>([]);
  const dustIndexRef = useRef(0);

  useEffect(() => {
    // Disable on touch screens (coarse pointing devices) to prevent mobile layout thrashing
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    // Pop the particle array pool with static objects to completely eliminate GC halts
    if (dustRef.current.length === 0) {
      const arr: VaporDust[] = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        arr.push({
          active: false,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          size: 0,
          alpha: 0,
          life: 0,
          maxLife: 0,
        });
      }
      dustRef.current = arr;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Request direct visual low-latency context
    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!ctx) return;

    // Screen resolution and scale calibration (High DPI Retina display ready)
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Populate Fluid trail nodes
    if (nodesRef.current.length === 0) {
      const initialNodes: FluidPathNode[] = [];
      for (let i = 0; i < TRAIL_LENGTH; i++) {
        const ratio = i / TRAIL_LENGTH;
        initialNodes.push({
          x: -200,
          y: -200,
          vx: 0,
          vy: 0,
          // Organic fluid envelope thickness (reaches maximum body depth in center, tapers gracefully)
          width: i === 0 ? 1 : 4 + Math.sin(ratio * Math.PI) * 14 + (1 - ratio) * 4,
          // Sophisticated visual alpha curve
          alpha: i === 0 ? 0.95 : 0.45 * Math.sin(ratio * Math.PI),
        });
      }
      nodesRef.current = initialNodes;
    }

    // Passive mouse event listener to decouple rendering calculations from input events
    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      const mouse = mouseRef.current;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (mouse.leadX < 0) {
        mouse.leadX = e.clientX;
        mouse.leadY = e.clientY;
        mouse.lastX = e.clientX;
        mouse.lastY = e.clientY;
        nodesRef.current.forEach((n) => {
          n.x = e.clientX;
          n.y = e.clientY;
        });
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const spawnVaporDust = (x: number, y: number, vx: number, vy: number, count = 2) => {
      const pool = dustRef.current;
      let index = dustIndexRef.current;

      for (let i = 0; i < count; i++) {
        const p = pool[index];
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.5 + 0.5;

        p.active = true;
        p.x = x;
        p.y = y;
        p.vx = vx * 0.12 + Math.cos(angle) * speed;
        p.vy = vy * 0.12 + Math.sin(angle) * speed;
        p.size = Math.random() * 2.5 + 1.0;
        p.alpha = Math.random() * 0.45 + 0.25;
        p.life = 0;
        p.maxLife = Math.random() * 35 + 25;

        index = (index + 1) % PARTICLE_COUNT;
      }
      dustIndexRef.current = index;
    };

    const handleMouseDown = () => {
      setIsClicking(true);
      const mouse = mouseRef.current;
      spawnVaporDust(mouse.leadX, mouse.leadY, mouse.vx, mouse.vy, 8);
    };

    const handleMouseUp = () => setIsClicking(false);

    // Watch hover of interactive actions to calculate magnet snap grids
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target?.closest('a, button, [role="button"], .cursor-pointer') as HTMLElement | null;

      if (interactive) {
        setIsHovered(true);
        const rect = interactive.getBoundingClientRect();
        const mouse = mouseRef.current;
        mouse.snapTarget = interactive;
        mouse.snapX = rect.left + rect.width / 2;
        mouse.snapY = rect.top + rect.height / 2;
        mouse.isSnapping = true;
      } else {
        setIsHovered(false);
        const mouse = mouseRef.current;
        mouse.snapTarget = null;
        mouse.isSnapping = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    let animationId: number;
    let time = 0;

    // Advanced rendering pipeline utilizing spring integration systems
    const renderLoop = () => {
      time += 0.04;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const mouse = mouseRef.current;

      // Magnetic Core Snapping Physics (UX perfection: locks coordinate onto interaction centers)
      let targetX = mouse.x;
      let targetY = mouse.y;

      if (mouse.isSnapping && mouse.snapTarget) {
        const rect = mouse.snapTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Blend snap and real coordinates based on hover proximity
        const dx = mouse.x - centerX;
        const dy = mouse.y - centerY;
        const distance = Math.hypot(dx, dy);
        
        if (distance < 75) {
          // Snap tightly
          targetX = centerX + dx * 0.15;
          targetY = centerY + dy * 0.15;
        }
      }

      // High-precision pointer feedback kinematics (Fast, springy response to hand motion)
      // Decreased springK values to provide ultra-smooth, floaty, luxurious tracking
      const springK = isHovered ? 0.20 : 0.15;
      const prevX = mouse.leadX;
      const prevY = mouse.leadY;

      mouse.leadX += (targetX - mouse.leadX) * springK;
      mouse.leadY += (targetY - mouse.leadY) * springK;
      mouse.vx = mouse.leadX - prevX;
      mouse.vy = mouse.leadY - prevY;

      const nodes = nodesRef.current;

      if (nodes.length > 0) {
        // Core leading anchor point
        nodes[0].x = mouse.leadX;
        nodes[0].y = mouse.leadY;

        // Perform Verlet-style relaxation
        for (let i = 1; i < TRAIL_LENGTH; i++) {
          const prevNode = nodes[i - 1];
          const currNode = nodes[i];

          const dx = prevNode.x - currNode.x;
          const dy = prevNode.y - currNode.y;

          // Connective string pull
          const k = 0.12 + (isHovered ? 0.05 : 0);
          currNode.vx += dx * k;
          currNode.vy += dy * k;

          // Drag coefficient
          const drag = isHovered ? 0.65 : 0.70;
          currNode.vx *= drag;
          currNode.vy *= drag;

          currNode.x += currNode.vx;
          currNode.y += currNode.vy;
        }

        // Spawn dynamic spark/vapor dust down the fluid velocity conduit
        if (isVisible && Math.abs(mouse.vx) + Math.abs(mouse.vy) > 0.8) {
          if (Math.random() < 0.25) {
            spawnVaporDust(mouse.leadX, mouse.leadY, mouse.vx, mouse.vy, 1);
          }
        }

        // Draw multiple overlapping, fluid ribbons for authentic volumetric smoke (Pristine Bezier-curve rendering)
        if (isVisible && mouse.leadX > 0) {
          
          // PHASE 1: Fluid Multi-line Volumetric Rendering
          for (let stream = 0; stream < JET_STREAM_COUNT; stream++) {
            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            ctx.beginPath();
            
            // Generate starting position in a completely stationary manner to remove circular spin
            const lx = nodes[0].x;
            const ly = nodes[0].y;
            ctx.moveTo(lx, ly);

            for (let i = 1; i < TRAIL_LENGTH - 1; i++) {
              const node = nodes[i];
              const nextNode = nodes[i + 1];

              // Clean direct coordinates without any self rotating wave displacement or jitter
              const wx = (node.x + nextNode.x) / 2;
              const wy = (node.y + nextNode.y) / 2;

              const currOffsetWx = node.x;
              const currOffsetWy = node.y;

              ctx.quadraticCurveTo(currOffsetWx, currOffsetWy, wx, wy);
            }

            // Stream Styling (Layer parameters range from core dense filaments to ambient gas shadows)
            if (stream === 0) {
              // Thick Atmospheric Mist Envelope
              ctx.lineWidth = isHovered ? 12 : 8;
              ctx.strokeStyle = `rgba(255, 255, 255, ${isHovered ? 0.06 : 0.04})`;
            } else if (stream === 1) {
              // Primary Fluid Plasma Thread
              ctx.lineWidth = isHovered ? 5 : 3.0;
              ctx.strokeStyle = `rgba(255, 255, 255, ${isHovered ? 0.18 : 0.14})`;
            } else {
              // High-Intensity Incandescent Inner Conduit Line
              ctx.lineWidth = isHovered ? 2.0 : 1.0;
              ctx.strokeStyle = `rgba(255, 255, 255, ${isHovered ? 0.50 : 0.35})`;
            }

            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // PHASE 2: Draw Particle Vapor Spark Dust
      const dust = dustRef.current;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = dust[i];
        if (!p.active) continue;

        p.life++;
        if (p.life >= p.maxLife) {
          p.active = false;
          continue;
        }

        // Apply physical convection and fluid deceleration forces
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.vy *= 0.95;
        p.y -= 0.08; // upward thermal chimney drift

        const lifeRatio = 1 - p.life / p.maxLife;
        const alpha = p.alpha * Math.sin(lifeRatio * Math.PI * 0.5);

        ctx.save();
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.4 + lifeRatio * 0.6), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // PHASE 3: Highly Polished Elegant Studio Pointer Anchor Representation
      if (isVisible && mouse.leadX > 0) {
        ctx.save();
        ctx.translate(mouse.leadX, mouse.leadY);

        if (isHovered) {
          // Action Snap Grip feedback animation
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.lineWidth = 1;

          // Elegant outer rotating target solar focal ring
          ctx.beginPath();
          ctx.arc(0, 0, isClicking ? 6 : 10, 0, Math.PI * 2);
          ctx.stroke();

          // High-precision core anchor point
          ctx.fillStyle = 'rgba(255, 255, 255, 1)';
          ctx.beginPath();
          ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Standard modern studio pointer
          ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
          ctx.beginPath();
          ctx.arc(0, 0, isClicking ? 3.5 : 5.0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
          ctx.beginPath();
          ctx.arc(0, 0, isClicking ? 1.5 : 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animationId = requestAnimationFrame(renderLoop);
    };

    animationId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationId);
    };
  }, [isVisible, isHovered, isClicking]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] mix-blend-difference hidden md:block select-none"
      style={{ backfaceVisibility: 'hidden', transform: 'translate3d(0, 0, 0)' }}
    />
  );
}
