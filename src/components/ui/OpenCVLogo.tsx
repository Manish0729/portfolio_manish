'use client';

export default function OpenCVLogo() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg 
        width="48" 
        height="48" 
        viewBox="0 0 48 48" 
        className="drop-shadow-sm"
      >
        {/* Red Circle */}
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="#FF0000"
          opacity="0.8"
        />
        {/* Green Circle */}
        <circle
          cx="28"
          cy="20"
          r="18"
          fill="#00FF00"
          opacity="0.8"
        />
        {/* Blue Circle */}
        <circle
          cx="24"
          cy="28"
          r="18"
          fill="#0000FF"
          opacity="0.8"
        />
        {/* OpenCV Text */}
        <text
          x="24"
          y="32"
          textAnchor="middle"
          className="text-xs font-bold fill-white drop-shadow-md"
          style={{ fontFamily: 'Arial, sans-serif' }}
        >
          OpenCV
        </text>
      </svg>
    </div>
  );
}
