import React from 'react';

interface ParallaxSectionProps {
  image: string;
  height?: string;
  overlayOpacity?: number;
  children?: React.ReactNode;
}

export default function ParallaxSection({ 
  image, 
  height = "h-[50vh]", 
  overlayOpacity = 0.3,
  children 
}: ParallaxSectionProps) {
  return (
    <div 
      className={`relative w-full ${height} bg-fixed bg-center bg-cover flex items-center justify-center`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div 
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      ></div>
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
