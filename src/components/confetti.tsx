'use client';

import React, { useEffect, useState } from 'react';

const ConfettiPiece = ({ id, color, left, delay }: { id: number, color: string, left: string, delay: string }) => (
  <div
    key={id}
    className="absolute top-0 h-4 w-2 rounded-full"
    style={{
      backgroundColor: color,
      left: left,
      animation: `confetti-fall 5s ${delay} linear infinite`,
      transform: `rotate(${Math.random() * 360}deg)`,
    }}
  />
);

export const Confetti = () => {
  const [pieces, setPieces] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const confettiColors = ['#7C3AED', '#3B82F6', '#F59E0B', '#10B981', '#EF4444'];
    const newPieces = Array.from({ length: 100 }).map((_, i) => {
      const color = confettiColors[i % confettiColors.length];
      const left = `${Math.random() * 100}%`;
      const delay = `${Math.random() * 5}s`;
      return <ConfettiPiece key={i} id={i} color={color} left={left} delay={delay} />;
    });
    setPieces(newPieces);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
      {pieces}
    </div>
  );
};
