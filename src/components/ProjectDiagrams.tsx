interface DiagramProps {
  type: 'student-analyzer' | 'todo-app' | 'smart-campus-analytics';
  className?: string;
}

export function ProjectDiagram({ type, className = '' }: DiagramProps) {
  if (type === 'smart-campus-analytics') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#0A1024] ${className}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_24%,rgba(139,107,255,0.24),transparent_60%),radial-gradient(ellipse_at_22%_80%,rgba(67,97,238,0.14),transparent_58%)]" />
        <svg
          viewBox="0 0 480 360"
          className="relative h-full w-full p-7"
          fill="none"
        >
          <defs>
            <pattern id="campusGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                stroke="rgba(168,180,224,0.06)"
                strokeWidth="1"
              />
            </pattern>
            <linearGradient id="campusArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8B6BFF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0F1733" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="480" height="360" fill="url(#campusGrid)" />

          {/* Main analytics frame */}
          <rect
            x="40"
            y="38"
            width="400"
            height="284"
            rx="14"
            fill="#0F1733"
            stroke="rgba(168,180,224,0.2)"
            strokeWidth="1"
          />

          {/* Header row */}
          <text
            x="66"
            y="70"
            fill="#F2F4FB"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="500"
          >
            smart-campus-analytics
          </text>
          <text
            x="334"
            y="70"
            fill="#B7A2FF"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            campus · trends
          </text>
          <line
            x1="64"
            y1="86"
            x2="416"
            y2="86"
            stroke="rgba(168,180,224,0.12)"
            strokeWidth="1"
          />

          {/* Three modular summary panels (non-numeric visual blocks) */}
          <rect
            x="64"
            y="102"
            width="108"
            height="46"
            rx="8"
            fill="#131D3E"
            stroke="rgba(168,180,224,0.14)"
            strokeWidth="1"
          />
          <rect x="78" y="116" width="52" height="5" rx="2.5" fill="#B7A2FF" fillOpacity="0.75" />
          <rect x="78" y="128" width="76" height="5" rx="2.5" fill="#8D98BA" fillOpacity="0.45" />

          <rect
            x="186"
            y="102"
            width="108"
            height="46"
            rx="8"
            fill="#131D3E"
            stroke="rgba(139,107,255,0.3)"
            strokeWidth="1"
          />
          <rect x="200" y="116" width="60" height="5" rx="2.5" fill="#D6CCFF" fillOpacity="0.85" />
          <rect x="200" y="128" width="74" height="5" rx="2.5" fill="#8B6BFF" fillOpacity="0.5" />

          <rect
            x="308"
            y="102"
            width="108"
            height="46"
            rx="8"
            fill="#131D3E"
            stroke="rgba(168,180,224,0.14)"
            strokeWidth="1"
          />
          <rect x="322" y="116" width="46" height="5" rx="2.5" fill="#B7A2FF" fillOpacity="0.75" />
          <rect x="322" y="128" width="76" height="5" rx="2.5" fill="#8D98BA" fillOpacity="0.45" />

          {/* Trend chart area */}
          <line x1="64" y1="194" x2="416" y2="194" stroke="rgba(168,180,224,0.08)" strokeWidth="1" />
          <line x1="64" y1="230" x2="416" y2="230" stroke="rgba(168,180,224,0.08)" strokeWidth="1" />
          <line x1="64" y1="266" x2="416" y2="266" stroke="rgba(168,180,224,0.12)" strokeWidth="1" />

          <path
            d="M 72 248 C 118 242, 136 206, 180 212 C 224 218, 250 178, 294 184 C 338 190, 366 162, 408 170 L 408 266 L 72 266 Z"
            fill="url(#campusArea)"
          />
          <path
            d="M 72 248 C 118 242, 136 206, 180 212 C 224 218, 250 178, 294 184 C 338 190, 366 162, 408 170"
            stroke="#B7A2FF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 72 256 C 122 250, 152 232, 196 234 C 244 236, 274 210, 320 214 C 358 218, 382 198, 408 202"
            stroke="#6C47FF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {/* Data point markers */}
          {[
            { x: 180, y: 212 },
            { x: 294, y: 184 },
            { x: 408, y: 170 },
          ].map((pt, i) => (
            <g key={i}>
              <circle cx={pt.x} cy={pt.y} r="7" fill="rgba(139,107,255,0.22)" />
              <circle cx={pt.x} cy={pt.y} r="3.5" fill="#F2F4FB" stroke="#8B6BFF" strokeWidth="1.5" />
            </g>
          ))}

          {/* Bottom caption */}
          <text
            x="66"
            y="298"
            fill="#8D98BA"
            fontSize="9.2"
            fontFamily="JetBrains Mono, monospace"
          >
            activity · resource flow · predictive insights
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'student-analyzer') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#0A1024] ${className}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_22%,rgba(139,107,255,0.22),transparent_60%),radial-gradient(ellipse_at_18%_82%,rgba(67,97,238,0.12),transparent_55%)]" />
        <svg
          viewBox="0 0 480 360"
          className="relative h-full w-full p-7"
          fill="none"
        >
          <defs>
            <pattern id="analyzerGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                stroke="rgba(168,180,224,0.06)"
                strokeWidth="1"
              />
            </pattern>
            <linearGradient id="barGradActive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B7A2FF" />
              <stop offset="100%" stopColor="#6C47FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="barGradSoft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8B6BFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#1E2952" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <rect width="480" height="360" fill="url(#analyzerGrid)" />

          {/* Outer analytical frame */}
          <rect
            x="40"
            y="42"
            width="400"
            height="276"
            rx="14"
            fill="#0F1733"
            stroke="rgba(168,180,224,0.18)"
            strokeWidth="1"
          />

          {/* Top schematic header */}
          <text
            x="66"
            y="74"
            fill="#F2F4FB"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="500"
          >
            analyzer.py
          </text>
          <text
            x="312"
            y="74"
            fill="#8D98BA"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            total · avg · grade
          </text>
          <line
            x1="64"
            y1="90"
            x2="416"
            y2="90"
            stroke="rgba(168,180,224,0.12)"
            strokeWidth="1"
          />

          {/* Horizontal reference baselines */}
          {[132, 168, 204, 240].map((yPos) => (
            <line
              key={yPos}
              x1="64"
              y1={yPos}
              x2="416"
              y2={yPos}
              stroke="rgba(168,180,224,0.08)"
              strokeWidth="1"
            />
          ))}

          {/* Subject bars (abstract visual schematic, no fake scores) */}
          <rect x="86" y="156" width="38" height="84" rx="6" fill="url(#barGradSoft)" />
          <rect x="148" y="128" width="38" height="112" rx="6" fill="url(#barGradActive)" />
          <rect x="210" y="146" width="38" height="94" rx="6" fill="url(#barGradSoft)" />
          <rect x="272" y="118" width="38" height="122" rx="6" fill="url(#barGradActive)" />
          <rect x="334" y="140" width="38" height="100" rx="6" fill="url(#barGradSoft)" />

          {/* Dashed mean/average line */}
          <line
            x1="64"
            y1="142"
            x2="416"
            y2="142"
            stroke="#D6CCFF"
            strokeWidth="1.4"
            strokeDasharray="5 4"
            strokeOpacity="0.85"
          />
          <text
            x="378"
            y="135"
            fill="#D6CCFF"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
          >
            avg
          </text>

          {/* Axis labels */}
          {['S1', 'S2', 'S3', 'S4', 'S5'].map((lbl, i) => (
            <text
              key={lbl}
              x={105 + i * 62}
              y="260"
              textAnchor="middle"
              fill="#7E89AA"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {lbl}
            </text>
          ))}

          {/* Bottom formula output bar */}
          <line
            x1="64"
            y1="278"
            x2="416"
            y2="278"
            stroke="rgba(168,180,224,0.12)"
            strokeWidth="1"
          />
          <text
            x="66"
            y="300"
            fill="#B7A2FF"
            fontSize="9.2"
            fontFamily="JetBrains Mono, monospace"
          >
            total = sum(marks)   ·   avg = total / n   ·   eval(avg)
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#0A1024] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_24%,rgba(139,107,255,0.22),transparent_58%),radial-gradient(ellipse_at_82%_78%,rgba(99,102,241,0.12),transparent_55%)]" />
      <svg
        viewBox="0 0 480 360"
        className="relative h-full w-full p-7"
        fill="none"
      >
        <defs>
          <pattern id="todoDots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.9" fill="rgba(168,180,224,0.13)" />
          </pattern>
        </defs>
        <rect width="480" height="360" fill="url(#todoDots)" />

        {/* App window frame */}
        <rect
          x="64"
          y="40"
          width="352"
          height="280"
          rx="14"
          fill="#0F1733"
          stroke="rgba(168,180,224,0.2)"
          strokeWidth="1"
        />

        {/* Window top bar */}
        <text
          x="90"
          y="72"
          fill="#F2F4FB"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          Daily Tasks
        </text>
        <text
          x="332"
          y="72"
          fill="#8D98BA"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          HTML · CSS · JS
        </text>

        {/* Add task input bar */}
        <rect
          x="88"
          y="88"
          width="234"
          height="34"
          rx="8"
          fill="#080D1F"
          stroke="rgba(168,180,224,0.2)"
          strokeWidth="1"
        />
        <text
          x="102"
          y="109"
          fill="#6C779A"
          fontSize="9.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Add a new task...
        </text>
        <rect x="330" y="88" width="62" height="34" rx="8" fill="#7A5AF8" />
        <text
          x="361"
          y="109"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          + Add
        </text>

        {/* Task row 1 (completed) */}
        <rect
          x="88"
          y="138"
          width="304"
          height="38"
          rx="8"
          fill="#121C3D"
          stroke="rgba(139,107,255,0.28)"
          strokeWidth="1"
        />
        <rect x="102" y="149" width="16" height="16" rx="4" fill="#7A5AF8" />
        <path
          d="M 106 157 L 109 160 L 114.5 154"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="130"
          y1="157"
          x2="258"
          y2="157"
          stroke="#8D98BA"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <path
          d="M 372 153 L 379 160 M 379 153 L 372 160"
          stroke="#6C779A"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Task row 2 (active) */}
        <rect
          x="88"
          y="186"
          width="304"
          height="38"
          rx="8"
          fill="#141F44"
          stroke="rgba(168,180,224,0.16)"
          strokeWidth="1"
        />
        <rect
          x="102"
          y="197"
          width="16"
          height="16"
          rx="4"
          stroke="#B7A2FF"
          strokeWidth="1.5"
        />
        <rect x="130" y="201" width="168" height="7" rx="3.5" fill="#D7DCF0" fillOpacity="0.82" />
        <path
          d="M 372 201 L 379 208 M 379 201 L 372 208"
          stroke="#8D98BA"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Task row 3 (active) */}
        <rect
          x="88"
          y="234"
          width="304"
          height="38"
          rx="8"
          fill="#141F44"
          stroke="rgba(168,180,224,0.16)"
          strokeWidth="1"
        />
        <rect
          x="102"
          y="245"
          width="16"
          height="16"
          rx="4"
          stroke="rgba(168,180,224,0.4)"
          strokeWidth="1.5"
        />
        <rect x="130" y="249" width="128" height="7" rx="3.5" fill="#B0B8D4" fillOpacity="0.65" />
        <path
          d="M 372 249 L 379 256 M 379 249 L 372 256"
          stroke="#8D98BA"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Bottom action bar */}
        <text
          x="90"
          y="298"
          fill="#7E89AA"
          fontSize="8.8"
          fontFamily="JetBrains Mono, monospace"
        >
          Add · Complete · Delete
        </text>
        <text
          x="336"
          y="298"
          fill="#B7A2FF"
          fontSize="8.8"
          fontFamily="JetBrains Mono, monospace"
        >
          Clear done
        </text>
      </svg>
    </div>
  );
}
