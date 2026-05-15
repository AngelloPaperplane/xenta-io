export default function DonutChart({ size = 120, strokeWidth = 12 }) {
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform"
      >
        <defs>
          {/* DEFINING THE LINEAR GRADIENT:
              Using the hex codes from your Figma (#FFAC00 to #FF4B00).
              x1, y1, x2, y2 define the direction (vertical in this case)
          */}
          <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFAC00" />
            <stop offset="100%" stopColor="#FF4B00" />
          </linearGradient>
        </defs>

        {/* Background Circle (Optional, for the empty track) */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-white/10"
        />

        {/* Progress Circle with Gradient */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="url(#orangeGradient)" // APPLYING THE GRADIENT HERE
          strokeWidth={strokeWidth}
          strokeDasharray={2 * Math.PI * radius}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>

      {/* TEXT INSIDE: Absolute positioned to stay in the center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-z-xs text-white font-normal mb-1">Total</p>
        <p className="font-zalando font-bold text-white text-z-xs leading-none">
          000,000
        </p>
        <p className="font-zalando font-bold text-white text-z-xs leading-none">
          COP
        </p>
      </div>
    </div>
  );
}
