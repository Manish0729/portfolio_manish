'use client';

export default function YOLOv5Logo() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg 
        width="48" 
        height="48" 
        viewBox="0 0 48 48" 
        className="drop-shadow-sm"
      >
        {/* YOLO Background Circle */}
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="#1A142D"
          stroke="#9D50BB"
          strokeWidth="2"
        />
        {/* YOLO Text */}
        <text
          x="24"
          y="18"
          textAnchor="middle"
          className="text-xs font-bold fill-white"
          style={{ fontFamily: 'Arial, sans-serif', fontSize: '8px' }}
        >
          YOLO
        </text>
        {/* v5 Text */}
        <text
          x="24"
          y="30"
          textAnchor="middle"
          className="text-xs font-bold fill-white"
          style={{ fontFamily: 'Arial, sans-serif', fontSize: '6px' }}
        >
          v5
        </text>
        {/* Decorative elements */}
        <circle
          cx="24"
          cy="36"
          r="2"
          fill="#9D50BB"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}
