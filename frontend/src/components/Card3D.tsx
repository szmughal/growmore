'use client';

import React, { useState, useRef, useCallback } from 'react';

interface Card3DProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: 'emerald' | 'cyan' | 'amber' | 'indigo' | 'purple' | 'rose' | 'none';
  enableGlare?: boolean;
}

export default function Card3D({
  children,
  className = '',
  maxTilt = 7,
  glowColor = 'none',
  enableGlare = true,
  ...props
}: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState<string>('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glarePosition, setGlarePosition] = useState<{ x: number; y: number; opacity: number }>({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const glowStyles: Record<string, string> = {
    emerald: 'hover:border-emerald-400/60 hover:shadow-[0_12px_30px_-8px_rgba(16,185,129,0.22)]',
    cyan: 'hover:border-cyan-400/60 hover:shadow-[0_12px_30px_-8px_rgba(6,182,212,0.22)]',
    amber: 'hover:border-amber-400/60 hover:shadow-[0_12px_30px_-8px_rgba(245,158,11,0.22)]',
    indigo: 'hover:border-indigo-400/60 hover:shadow-[0_12px_30px_-8px_rgba(99,102,241,0.22)]',
    purple: 'hover:border-purple-400/60 hover:shadow-[0_12px_30px_-8px_rgba(139,92,246,0.22)]',
    rose: 'hover:border-rose-400/60 hover:shadow-[0_12px_30px_-8px_rgba(244,63,94,0.22)]',
    none: 'hover:border-slate-300 hover:shadow-lg',
  };

  const glareGradients: Record<string, string> = {
    emerald: 'radial-gradient(circle at {{x}}% {{y}}%, rgba(16,185,129,0.18), transparent 70%)',
    cyan: 'radial-gradient(circle at {{x}}% {{y}}%, rgba(6,182,212,0.18), transparent 70%)',
    amber: 'radial-gradient(circle at {{x}}% {{y}}%, rgba(245,158,11,0.16), transparent 70%)',
    indigo: 'radial-gradient(circle at {{x}}% {{y}}%, rgba(99,102,241,0.18), transparent 70%)',
    purple: 'radial-gradient(circle at {{x}}% {{y}}%, rgba(139,92,246,0.18), transparent 70%)',
    rose: 'radial-gradient(circle at {{x}}% {{y}}%, rgba(244,63,94,0.18), transparent 70%)',
    none: 'radial-gradient(circle at {{x}}% {{y}}%, rgba(255,255,255,0.4), transparent 65%)',
  };

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    // Check if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = Number((((y - centerY) / centerY) * -maxTilt).toFixed(2));
    const rotateY = Number((((x - centerX) / centerX) * maxTilt).toFixed(2));

    const glareX = Math.round((x / rect.width) * 100);
    const glareY = Math.round((y / rect.height) * 100);

    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`);
    setGlarePosition({ x: glareX, y: glareY, opacity: 1 });
  }, [maxTilt]);

  const handlePointerEnter = () => {
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
  };

  const selectedGlareTemplate = glareGradients[glowColor] || glareGradients.none;
  const computedGlareBg = selectedGlareTemplate
    .replace('{{x}}', glarePosition.x.toString())
    .replace('{{y}}', glarePosition.y.toString());

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: transformStyle,
        transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
      }}
      className={`card-3d-inner relative rounded-xl border border-slate-200/90 bg-white transition-all duration-200 ${glowStyles[glowColor] || glowStyles.none} ${className}`}
      {...props}
    >
      {/* Dynamic Specular 3D Glare */}
      {enableGlare && (
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-xl transition-opacity duration-300"
          style={{
            background: computedGlareBg,
            opacity: glarePosition.opacity,
          }}
          aria-hidden="true"
        />
      )}

      {/* Card Content with 3D Depth */}
      <div className="relative z-0 h-full w-full">
        {children}
      </div>
    </div>
  );
}
