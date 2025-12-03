"use client";

import { useState, useRef } from "react";

interface DraggablePlantProps {
  emoji: string;
  potColor: string;
  initialX?: number;
  initialY?: number;
}

export default function DraggablePlant({
  emoji,
  potColor,
  initialX = 0,
  initialY = 0
}: DraggablePlantProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const dragRef = useRef<{ startX: number; startY: number; offsetX: number; offsetY: number }>({
    startX: 0,
    startY: 0,
    offsetX: initialX,
    offsetY: initialY,
  });

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.offsetX = position.x;
    dragRef.current.offsetY = position.y;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragRef.current.startX;
    const deltaY = e.clientY - dragRef.current.startY;

    setPosition({
      x: dragRef.current.offsetX + deltaX,
      y: dragRef.current.offsetY + deltaY,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={`flex flex-col items-center ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        userSelect: 'none',
        position: 'relative',
        zIndex: isDragging ? 100 : 10,
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="text-6xl">{emoji}</div>
      <div className={`w-16 h-12 bg-gradient-to-b ${potColor} rounded-b-2xl`}></div>
    </div>
  );
}
