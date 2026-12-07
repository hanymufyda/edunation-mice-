interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  variant?: 'gentle' | 'layered';
}

export function WaveDivider({
  topColor = 'transparent',
  bottomColor = '#F5F2E8',
  variant = 'gentle',
}: WaveDividerProps) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      {variant === 'layered' ? (
        <svg
          viewBox="0 0 1440 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-16 md:h-20 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C240 76 480 80 720 48C960 16 1200 12 1440 52V88H0V32Z"
            fill={bottomColor}
            fillOpacity="0.35"
          />
          <path
            d="M0 54C280 86 560 22 840 44C1120 66 1280 44 1440 28V88H0V54Z"
            fill={bottomColor}
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-14 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 24C320 72 640 72 960 36C1160 14 1320 12 1440 28V72H0V24Z"
            fill={bottomColor}
          />
        </svg>
      )}
    </div>
  );
}
