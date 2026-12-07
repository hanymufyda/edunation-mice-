export function HeroJakartaEducationSvg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Soft radial glows & geometric rings for depth on Navy Scholar (#1B365D) */}
      <div className="absolute -top-28 -left-28 w-80 h-80 sm:w-[460px] sm:h-[460px] rounded-full bg-[#00A896]/[0.18] blur-3xl animate-float-glow" />
      <div className="absolute top-12 -left-10 w-40 h-40 rounded-full border border-[#FFD166]/[0.18] animate-float-slow-reverse" />
      <div className="absolute -top-20 -right-24 w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full bg-[#FF6B00]/[0.12] blur-3xl animate-float-glow" />
      <div className="absolute top-28 right-8 w-52 h-52 rounded-full border border-[#00A896]/[0.2] hidden sm:block animate-float-slow" />
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-52 rounded-full bg-[#FFD166]/[0.07] blur-3xl" />

      {/* Twinkling Star Sparkles & Soft Light Particles */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-14 left-[18%] w-4 h-4 animate-twinkle"
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          fill="#FFD166"
          fillOpacity="0.65"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animationDelay: '-1.4s' }}
        className="absolute top-44 right-[22%] w-3.5 h-3.5 animate-twinkle hidden sm:block"
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          fill="#00A896"
          fillOpacity="0.7"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animationDelay: '-2.6s' }}
        className="absolute top-64 left-[12%] w-4 h-4 animate-twinkle hidden md:block"
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          fill="#FF6B00"
          fillOpacity="0.6"
        />
      </svg>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animationDelay: '-0.8s' }}
        className="absolute top-80 right-[11%] w-3.5 h-3.5 animate-twinkle hidden md:block"
      >
        <path
          d="M10 1.5L12 8L18.5 10L12 12L10 18.5L8 12L1.5 10L8 8L10 1.5Z"
          fill="#FFD166"
          fillOpacity="0.65"
        />
      </svg>
      <span
        style={{ animationDelay: '-1.9s' }}
        className="absolute top-24 left-[32%] w-2 h-2 rounded-full bg-[#FFD166]/65 blur-[0.5px] animate-twinkle"
      />
      <span
        style={{ animationDelay: '-0.5s' }}
        className="absolute top-56 right-[29%] w-1.5 h-1.5 rounded-full bg-[#FDFBF7]/60 animate-twinkle"
      />
      <span
        style={{ animationDelay: '-2.9s' }}
        className="absolute top-[22rem] left-[24%] w-2 h-2 rounded-full bg-[#00A896]/65 blur-[0.5px] animate-twinkle hidden sm:block"
      />
      <span
        style={{ animationDelay: '-3.4s' }}
        className="absolute top-36 left-[72%] w-1.5 h-1.5 rounded-full bg-[#FF6B00]/65 animate-twinkle"
      />

      {/* Subtle Sweeping Top-Right Education Motif: Graduation Cap (Topi Toga) & Stars */}
      <svg
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-6 right-4 sm:top-10 sm:right-12 lg:right-20 w-40 sm:w-56 lg:w-64 opacity-[0.24] animate-float-sway-right"
      >
        {/* Mortarboard / Topi Toga */}
        <path
          d="M130 46L34 86L130 126L226 86L130 46Z"
          stroke="#FFD166"
          strokeWidth="3.5"
          strokeLinejoin="round"
          fill="#00A896"
          fillOpacity="0.22"
        />
        <path
          d="M72 104V142C72 154 98 166 130 166C162 166 188 154 188 142V104"
          stroke="#00A896"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tassel */}
        <path
          d="M204 96V142"
          stroke="#FF6B00"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="204" cy="148" r="5.5" fill="#FF6B00" />
        {/* Subtle geometric sparkle & orbit */}
        <path
          d="M48 42L52 52L62 56L52 60L48 70L44 60L34 56L44 52L48 42Z"
          fill="#FFD166"
          fillOpacity="0.85"
        />
        <circle
          cx="216"
          cy="44"
          r="4.5"
          stroke="#00A896"
          strokeWidth="2.5"
        />
      </svg>

      {/* Subtle Left Education Motif: Open Book & Compass/Spark */}
      <svg
        viewBox="0 0 240 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-16 left-2 sm:top-20 sm:left-10 lg:left-16 w-32 sm:w-48 lg:w-56 opacity-[0.21] hidden md:block animate-float-sway-left"
      >
        <path
          d="M38 66C66 56 96 60 120 76C144 60 174 56 202 66V150C174 140 144 144 120 158C96 144 66 140 38 150V66Z"
          stroke="#00A896"
          strokeWidth="3.2"
          strokeLinejoin="round"
          fill="#00A896"
          fillOpacity="0.16"
        />
        <path
          d="M120 76V158"
          stroke="#FFD166"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M58 92C76 86 94 88 106 96M58 112C76 106 94 108 106 116M182 92C164 86 146 88 134 96M182 112C164 106 146 108 134 116"
          stroke="#FDFBF7"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.75"
        />
      </svg>

      {/* Flowing Wave Accents + Jakarta Architectural Skyline & Monas Silhouette */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 inset-x-0 w-full h-44 sm:h-56 lg:h-64"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Flowing subtle wave ribbons */}
        <path
          d="M0 176C260 128 520 220 780 182C1040 144 1260 112 1440 156V320H0V176Z"
          fill="#00A896"
          fillOpacity="0.14"
        />
        <path
          d="M0 218C300 264 580 170 900 206C1160 236 1320 202 1440 184V320H0V218Z"
          fill="#FFD166"
          fillOpacity="0.09"
        />

        {/* Jakarta Skyline & Monas Silhouette */}
        <g opacity="0.28">
          <path
            d="M36 320V216H84V320H36ZM100 320V184H158V320H100ZM174 320V232H220V320H174ZM236 320V172H290V320H236ZM306 320V208H356V320H306Z"
            fill="#00A896"
            fillOpacity="0.48"
          />
          <path
            d="M374 320V226H422V320H374ZM438 320V198H480V320H438Z"
            fill="#8AB8C8"
            fillOpacity="0.42"
          />
          {/* Monas Minimalist Silhouette */}
          <g>
            <path d="M522 320L530 296H618L626 320H522Z" fill="#8AB8C8" />
            <path d="M536 296L550 272H598L612 296H536Z" fill="#00A896" />
            <path d="M564 272L568 148H580L584 272H564Z" fill="#FDFBF7" fillOpacity="0.85" />
            <rect x="560" y="142" width="28" height="7" rx="2" fill="#00A896" />
            <path
              d="M574 108C579 117 583 123 581 132C579 137 577 140 574 142C571 140 569 137 567 132C565 123 569 117 574 108Z"
              fill="#FF6B00"
            />
          </g>
          <path
            d="M658 320V212H710V320H658ZM726 320V178H788V320H726ZM804 320V224H850V320H804Z"
            fill="#8AB8C8"
            fillOpacity="0.42"
          />
          <path
            d="M868 320V190H932V320H868ZM948 320V220H998V320H948Z"
            fill="#00A896"
            fillOpacity="0.48"
          />
          <path
            d="M1022 320V166H1082V320H1022ZM1098 320V196H1154V320H1098ZM1170 320V152H1230V320H1170ZM1246 320V206H1300V320H1246ZM1316 320V182H1378V320H1316Z"
            fill="#00A896"
            fillOpacity="0.48"
          />
        </g>
      </svg>
    </div>
  );
}

export function PageCornerOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 overflow-hidden z-0"
    >
      <div className="absolute -top-32 -right-28 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full bg-[#00A896]/[0.11] blur-3xl" />
      <div className="absolute top-28 -right-12 w-44 h-44 rounded-full bg-[#FFD166]/[0.18] blur-2xl" />

      <div className="absolute -bottom-36 -left-24 w-96 h-96 sm:w-[460px] sm:h-[460px] rounded-full bg-[#FF6B00]/[0.07] blur-3xl" />
      <div className="absolute bottom-24 -left-12 w-36 h-36 rounded-full bg-[#00A896]/[0.12] blur-2xl" />

      <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full border-[16px] border-[#1B365D]/[0.04]" />
    </div>
  );
}
