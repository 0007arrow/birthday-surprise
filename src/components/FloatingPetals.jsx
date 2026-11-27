import React, { useEffect, useRef } from 'react';

/**
 * FloatingPetals:
 * High-performance canvas-based romantic background.
 * Renders fluttering rose petals, soft glowing embers, and floating hearts
 * with natural physics, gentle wind sway, and depth of field blur.
 */
export const FloatingPetals = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Petal / Particle definitions
    const PARTICLE_COUNT = 32;
    const particles = [];

    const colors = [
      'rgba(244, 63, 110, 0.45)', // Rose pink
      'rgba(225, 29, 72, 0.40)',  // Deep rose
      'rgba(255, 175, 190, 0.55)', // Blush soft pink
      'rgba(254, 205, 211, 0.60)', // Pastel petal
      'rgba(230, 190, 104, 0.35)'  // Gold ember
    ];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 12 + 8,
        speedX: Math.random() * 1.2 - 0.3,
        speedY: Math.random() * 0.9 + 0.4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 1.5,
        oscillationSpeed: Math.random() * 0.02 + 0.01,
        oscillationDistance: Math.random() * 30 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: Math.random() > 0.35 ? 'petal' : 'heart',
        opacity: Math.random() * 0.5 + 0.3
      });
    }

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += Math.sin(time + p.oscillationSpeed) * 0.6 + p.speedX;
        p.rotation += p.rotationSpeed;

        // Wrap around bottom
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;

        if (p.type === 'petal') {
          // Draw organic rose petal shape
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-p.size / 2, -p.size / 2, -p.size, p.size / 3, 0, p.size);
          ctx.bezierCurveTo(p.size, p.size / 3, p.size / 2, -p.size / 2, 0, 0);
          ctx.fill();
        } else {
          // Draw delicate floating heart
          const hSize = p.size * 0.6;
          ctx.beginPath();
          ctx.moveTo(0, hSize / 4);
          ctx.bezierCurveTo(0, 0, -hSize / 2, 0, -hSize / 2, hSize / 2);
          ctx.bezierCurveTo(-hSize / 2, (hSize * 3) / 4, 0, (hSize * 7) / 8, 0, hSize);
          ctx.bezierCurveTo(0, (hSize * 7) / 8, hSize / 2, (hSize * 3) / 4, hSize / 2, hSize / 2);
          ctx.bezierCurveTo(hSize / 2, 0, 0, 0, 0, hSize / 4);
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      style={{ filter: 'drop-shadow(0 2px 4px rgba(225, 29, 72, 0.08))' }}
    />
  );
};
