export default function BeverageIllustration({ variant, name }) {
  const palettes = {
    'flat-white': {
      bg: '#EAE4D7',
      cup: '#FAF8F4',
      liquid: '#7C4B2A',
      accent: '#C9A27A',
      type: 'ceramic',
    },
    americano: {
      bg: '#E6E1D6',
      cup: '#F4F1EA',
      liquid: '#2E1B12',
      accent: '#9A6B3F',
      type: 'ceramic',
    },
    'cold-brew': {
      bg: '#E8E3D9',
      cup: '#FFFFFF',
      liquid: '#3B2214',
      accent: '#EFE5D5',
      type: 'iced',
    },
    'caramel-frappe': {
      bg: '#EAE2D4',
      cup: '#FFFFFF',
      liquid: '#9B653B',
      accent: '#D28E44',
      type: 'frappe',
    },
    'hibiscus-tea': {
      bg: '#EDE4DE',
      cup: '#FFFFFF',
      liquid: '#8E233A',
      accent: '#D96B78',
      type: 'iced',
    },
    latte: {
      bg: '#EAE4D7',
      cup: '#FAF8F4',
      liquid: '#8B5A36',
      accent: '#DFC5A4',
      type: 'ceramic',
    },
    'iced-caramel': {
      bg: '#E8E3D9',
      cup: '#FFFFFF',
      liquid: '#7E4D2B',
      accent: '#D4954B',
      type: 'iced',
    },
    'mocha-frappe': {
      bg: '#EAE2D4',
      cup: '#FFFFFF',
      liquid: '#4B2B1E',
      accent: '#F5EFE6',
      type: 'frappe',
    },
    matcha: {
      bg: '#E4EAE0',
      cup: '#FFFFFF',
      liquid: '#3C6E42',
      accent: '#D7E6D1',
      type: 'iced',
    },
    chai: {
      bg: '#ECE5D9',
      cup: '#FAF8F4',
      liquid: '#A46A3E',
      accent: '#C99768',
      type: 'ceramic',
    },
  };

  const theme = palettes[variant] || palettes.latte;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: theme.bg }}
      role="img"
      aria-label={`${name} studio beverage visual`}
    >
      {/* Subtle architectural travertine shadow */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background: 'linear-gradient(to top, rgba(26,26,26,0.06), transparent)',
        }}
      />

      {theme.type === 'ceramic' && (
        <svg viewBox="0 0 240 180" className="relative h-4/5 w-4/5 drop-shadow-sm">
          {/* Saucer */}
          <ellipse cx="120" cy="144" rx="64" ry="12" fill="#DDD5C7" />
          <ellipse cx="120" cy="141" rx="60" ry="10" fill={theme.cup} />
          {/* Cup Handle */}
          <path
            d="M164 84 C188 84, 188 120, 160 122"
            fill="none"
            stroke={theme.cup}
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Cup Body */}
          <path
            d="M72 72 L168 72 L156 132 C154 140, 86 140, 84 132 Z"
            fill={theme.cup}
          />
          {/* Liquid Surface */}
          <ellipse cx="120" cy="72" rx="48" ry="12" fill={theme.liquid} />
          {/* Latte Art / Crema */}
          <ellipse cx="120" cy="72" rx="34" ry="7.5" fill={theme.accent} opacity="0.7" />
          <path
            d="M120 67 C124 70, 128 73, 120 77 C112 73, 116 70, 120 67 Z"
            fill={theme.cup}
            opacity="0.85"
          />
          {/* Subtle Steam */}
          <path
            d="M106 46 Q101 36 108 26 M124 44 Q130 34 122 22"
            fill="none"
            stroke="#1E3932"
            strokeOpacity="0.22"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      )}

      {theme.type === 'iced' && (
        <svg viewBox="0 0 240 180" className="relative h-4/5 w-4/5 drop-shadow-sm">
          {/* Shadow */}
          <ellipse cx="120" cy="152" rx="42" ry="7" fill="rgba(26,26,26,0.12)" />
          {/* Glass Straw */}
          <path
            d="M132 54 L152 18"
            stroke="#1E3932"
            strokeOpacity="0.45"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Glass Tumbler */}
          <path
            d="M84 48 L156 48 L146 146 C145 151, 95 151, 94 146 Z"
            fill="rgba(255,255,255,0.7)"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2"
          />
          {/* Iced Liquid */}
          <path
            d="M87 62 L153 62 L145 144 C144 148, 96 148, 95 144 Z"
            fill={theme.liquid}
            opacity="0.92"
          />
          {/* Cream Layer */}
          <path
            d="M86 58 L154 58 L152 78 C134 86, 108 74, 88 82 Z"
            fill={theme.accent}
            opacity="0.9"
          />
          {/* Ice Cubes */}
          <rect x="98" y="68" width="18" height="16" rx="3" fill="#FFFFFF" fillOpacity="0.38" transform="rotate(-10 107 76)" />
          <rect x="122" y="72" width="18" height="16" rx="3" fill="#FFFFFF" fillOpacity="0.32" transform="rotate(14 131 80)" />
          {/* Glass Rim */}
          <ellipse cx="120" cy="48" rx="36" ry="6" fill="none" stroke="rgba(255,255,255,0.95)" strokeWidth="2" />
        </svg>
      )}

      {theme.type === 'frappe' && (
        <svg viewBox="0 0 240 180" className="relative h-4/5 w-4/5 drop-shadow-sm">
          {/* Shadow */}
          <ellipse cx="120" cy="154" rx="40" ry="7" fill="rgba(26,26,26,0.12)" />
          {/* Straw */}
          <path
            d="M126 36 L142 14"
            stroke="#006241"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Cup Body */}
          <path
            d="M84 62 L156 62 L145 148 C144 152, 96 152, 95 148 Z"
            fill={theme.liquid}
          />
          {/* Caramel Swirl */}
          <path
            d="M92 84 Q120 96 148 84 M96 112 Q120 124 144 112"
            fill="none"
            stroke={theme.accent}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.75"
          />
          {/* Whipped Cream Dome */}
          <path
            d="M84 62 C86 44, 102 36, 120 34 C138 36, 154 44, 156 62 Z"
            fill="#FAF7F0"
          />
          <path
            d="M100 48 C110 38, 130 38, 140 48"
            fill="none"
            stroke={theme.accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
