/**
 * Period-style SVG illustrations used as story thumbnails on the homepage.
 * They are intentionally NOT the actual comic art — they are the "newspaper's
 * editorial illustration" of each story, rendered in sepia/halftone style to
 * keep the front-page aesthetic intact. Clicking into a story reveals the
 * full-color comic.
 */

import type { ReactNode } from "react";

const SVG_DEFS: ReactNode = (
  <defs>
    <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
      <circle cx="1.2" cy="1.2" r="1.1" fill="rgba(28,18,8,.55)" />
    </pattern>
    <pattern
      id="hatch"
      width="6"
      height="6"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(45)"
    >
      <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(28,18,8,.5)" strokeWidth="1" />
    </pattern>
  </defs>
);

/** Cephus + Rufus + Cogitatron — the feature panel illustration. */
export function FeatureIllustration() {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
      }}
    >
      {SVG_DEFS}
      <rect x="0" y="360" width="800" height="140" fill="url(#hatch)" />
      <rect
        x="540"
        y="60"
        width="200"
        height="200"
        fill="rgba(250,244,232,.7)"
        stroke="rgba(28,18,8,.9)"
      />
      <line x1="640" y1="60" x2="640" y2="260" stroke="rgba(28,18,8,.9)" />
      <line x1="540" y1="160" x2="740" y2="160" stroke="rgba(28,18,8,.9)" />
      <rect x="80" y="180" width="340" height="200" fill="rgba(28,18,8,.75)" />
      <rect
        x="100"
        y="200"
        width="140"
        height="80"
        fill="rgba(250,244,232,.85)"
        stroke="rgba(28,18,8,.9)"
      />
      <rect x="260" y="200" width="140" height="80" fill="url(#dots)" />
      {[135, 195, 255, 315, 375].map((cx) => (
        <circle
          key={cx}
          cx={cx}
          cy="330"
          r="18"
          fill="none"
          stroke="rgba(250,244,232,.9)"
          strokeWidth="2"
        />
      ))}
      <line x1="135" y1="330" x2="148" y2="320" stroke="rgba(250,244,232,.9)" strokeWidth="2" />
      <line x1="195" y1="330" x2="180" y2="318" stroke="rgba(250,244,232,.9)" strokeWidth="2" />
      <line x1="255" y1="330" x2="265" y2="316" stroke="rgba(250,244,232,.9)" strokeWidth="2" />
      <line x1="315" y1="330" x2="315" y2="312" stroke="rgba(250,244,232,.9)" strokeWidth="2" />
      <line x1="375" y1="330" x2="362" y2="320" stroke="rgba(250,244,232,.9)" strokeWidth="2" />
      <line x1="250" y1="180" x2="250" y2="80" stroke="rgba(28,18,8,.9)" strokeWidth="2" />
      <circle cx="250" cy="76" r="6" fill="rgba(28,18,8,.9)" />
      <path
        d="M250 80 Q 270 50 300 60"
        stroke="rgba(28,18,8,.7)"
        strokeWidth="1.4"
        fill="none"
        strokeDasharray="4 3"
      />
      <path
        d="M250 80 Q 230 50 200 60"
        stroke="rgba(28,18,8,.7)"
        strokeWidth="1.4"
        fill="none"
        strokeDasharray="4 3"
      />
      {/* scientist */}
      <g fill="rgba(28,18,8,.92)">
        <ellipse cx="490" cy="170" rx="34" ry="38" />
        <path d="M462 142 Q 470 116 498 122 Q 510 108 528 130 Q 540 122 538 144 Q 524 150 510 144 Q 488 152 462 142Z" />
        <circle
          cx="478"
          cy="168"
          r="7"
          fill="rgba(250,244,232,.92)"
          stroke="rgba(28,18,8,.95)"
          strokeWidth="2"
        />
        <circle
          cx="502"
          cy="168"
          r="7"
          fill="rgba(250,244,232,.92)"
          stroke="rgba(28,18,8,.95)"
          strokeWidth="2"
        />
        <line x1="485" y1="168" x2="495" y2="168" stroke="rgba(28,18,8,.95)" strokeWidth="2" />
        <path d="M470 188 Q 490 196 510 188 Q 502 200 490 200 Q 478 200 470 188Z" />
        <path d="M475 218 L 490 226 L 505 218 L 505 234 L 490 226 L 475 234 Z" />
        <path d="M430 240 Q 490 230 550 240 L 560 380 L 420 380 Z" />
        <path d="M430 260 L 360 290 L 364 302 L 436 274 Z" />
      </g>
      <g stroke="rgba(28,18,8,.9)" strokeWidth="2" fill="none">
        <path d="M450 130 L 430 110 L 446 108 L 426 88" />
        <path d="M530 130 L 552 108 L 536 106 L 558 86" />
      </g>
      {/* dog */}
      <g fill="rgba(28,18,8,.95)">
        <ellipse cx="640" cy="380" rx="80" ry="28" />
        <path d="M580 380 Q 580 320 620 320 L 660 320 Q 700 320 700 360 L 700 380 Z" />
        <ellipse cx="710" cy="340" rx="34" ry="26" />
        <path d="M724 322 Q 740 296 736 332 Z" />
        <path d="M736 344 Q 760 342 758 354 Q 754 360 736 358 Z" />
        <circle cx="716" cy="336" r="2.5" fill="rgba(250,244,232,.95)" />
        <path d="M580 360 Q 560 340 568 320 Q 580 326 590 354 Z" />
        <rect x="600" y="392" width="10" height="22" />
        <rect x="640" y="392" width="10" height="22" />
        <rect x="680" y="392" width="10" height="22" />
      </g>
      <g>
        <path
          d="M520 286 Q 530 248 588 252 L 720 252 Q 760 252 760 280 Q 760 308 720 308 L 600 308 L 580 322 L 590 308 Q 520 308 520 286Z"
          fill="rgba(250,244,232,.96)"
          stroke="rgba(28,18,8,.95)"
          strokeWidth="1.6"
        />
        <text
          x="640"
          y="285"
          textAnchor="middle"
          fontFamily="var(--font-masthead-fallback), serif"
          fontSize="24"
          fill="rgba(28,18,8,.95)"
        >
          supper, presently?
        </text>
      </g>
    </svg>
  );
}

/** Lamp-Lighter rooftop airship illustration. */
export function LampLighterIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}
    >
      {SVG_DEFS}
      <circle cx="320" cy="70" r="34" fill="rgba(250,244,232,.92)" stroke="rgba(28,18,8,.9)" />
      <circle cx="312" cy="64" r="4" fill="rgba(28,18,8,.4)" />
      <circle cx="328" cy="80" r="3" fill="rgba(28,18,8,.4)" />
      <path
        d="M0 220 L 0 180 L 50 180 L 50 150 L 110 150 L 110 200 L 170 200 L 170 130 L 240 130 L 240 200 L 320 200 L 320 170 L 400 170 L 400 220 Z"
        fill="rgba(28,18,8,.92)"
      />
      <rect x="60" y="120" width="14" height="30" fill="rgba(28,18,8,.92)" />
      <rect x="200" y="100" width="14" height="30" fill="rgba(28,18,8,.92)" />
      <ellipse cx="160" cy="80" rx="60" ry="16" fill="rgba(28,18,8,.92)" />
      <rect x="142" y="92" width="36" height="10" fill="rgba(28,18,8,.92)" />
      <line x1="148" y1="96" x2="148" y2="106" stroke="rgba(28,18,8,.92)" strokeWidth="1.5" />
      <line x1="172" y1="96" x2="172" y2="106" stroke="rgba(28,18,8,.92)" strokeWidth="1.5" />
      <g fill="rgba(28,18,8,.95)">
        <ellipse cx="270" cy="180" rx="9" ry="11" />
        <path d="M256 200 Q 270 190 284 200 L 286 230 L 254 230 Z" />
        <path d="M286 210 L 310 196 L 312 204 L 288 220 Z" />
      </g>
      <rect x="0" y="220" width="400" height="80" fill="url(#hatch)" />
    </svg>
  );
}

/** Mrs. Pennington tea + creature illustration. */
export function PenningtonIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}
    >
      {SVG_DEFS}
      <rect x="40" y="200" width="320" height="14" fill="rgba(28,18,8,.92)" />
      <rect x="60" y="214" width="10" height="60" fill="rgba(28,18,8,.92)" />
      <rect x="330" y="214" width="10" height="60" fill="rgba(28,18,8,.92)" />
      <ellipse cx="140" cy="180" rx="42" ry="22" fill="rgba(28,18,8,.92)" />
      <path
        d="M180 178 Q 200 168 200 188"
        fill="none"
        stroke="rgba(28,18,8,.92)"
        strokeWidth="6"
      />
      <rect x="132" y="148" width="16" height="12" fill="rgba(28,18,8,.92)" />
      <path
        d="M140 142 Q 150 122 138 110 Q 124 100 138 80"
        stroke="rgba(28,18,8,.85)"
        strokeWidth="2"
        fill="none"
        strokeDasharray="3 3"
      />
      <path
        d="M250 188 Q 260 210 290 210 Q 320 210 330 188 Z"
        fill="rgba(28,18,8,.92)"
      />
      <g fill="rgba(250,244,232,.95)" stroke="rgba(28,18,8,.95)" strokeWidth="1.4">
        <ellipse cx="290" cy="186" rx="10" ry="8" />
        <circle cx="287" cy="184" r="1.3" fill="rgba(28,18,8,.95)" />
        <circle cx="293" cy="184" r="1.3" fill="rgba(28,18,8,.95)" />
        <path d="M285 192 Q 290 196 295 192" fill="none" />
      </g>
      <rect
        x="20"
        y="40"
        width="80"
        height="60"
        fill="none"
        stroke="rgba(28,18,8,.85)"
        strokeWidth="2"
      />
      <line x1="20" y1="40" x2="100" y2="100" stroke="rgba(28,18,8,.85)" />
      <line x1="100" y1="40" x2="20" y2="100" stroke="rgba(28,18,8,.85)" />
      <rect x="0" y="274" width="400" height="26" fill="url(#hatch)" />
    </svg>
  );
}

/** Mr. Quibble bicycle illustration. */
export function QuibbleIllustration() {
  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}
    >
      {SVG_DEFS}
      <g fill="none" stroke="rgba(28,18,8,.95)" strokeWidth="3">
        <circle cx="120" cy="220" r="56" />
        <circle cx="280" cy="220" r="56" />
        <line x1="120" y1="220" x2="220" y2="160" />
        <line x1="220" y1="160" x2="280" y2="220" />
        <line x1="220" y1="160" x2="200" y2="120" />
        <line x1="195" y1="120" x2="225" y2="120" />
        <line x1="280" y1="220" x2="270" y2="170" />
        <circle cx="270" cy="170" r="4" fill="rgba(28,18,8,.95)" />
      </g>
      <g fill="rgba(28,18,8,.95)">
        <circle cx="220" cy="100" r="16" />
        <path d="M210 116 L 230 116 L 240 160 L 200 160 Z" />
        <path d="M200 160 L 180 200 L 192 206 L 212 168 Z" />
      </g>
      <g stroke="rgba(28,18,8,.55)" strokeWidth="1.4" fill="none">
        <path d="M30 60 Q 100 50 180 70" />
        <path d="M40 80 Q 120 70 200 90" />
      </g>
      <rect x="0" y="276" width="400" height="44" fill="url(#hatch)" />
    </svg>
  );
}

/** Library bookshelf illustration. */
export function LibraryIllustration() {
  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}
    >
      {SVG_DEFS}
      <rect
        x="20"
        y="40"
        width="360"
        height="220"
        fill="none"
        stroke="rgba(28,18,8,.95)"
        strokeWidth="2"
      />
      <line x1="20" y1="100" x2="380" y2="100" stroke="rgba(28,18,8,.95)" strokeWidth="2" />
      <line x1="20" y1="160" x2="380" y2="160" stroke="rgba(28,18,8,.95)" strokeWidth="2" />
      <line x1="20" y1="220" x2="380" y2="220" stroke="rgba(28,18,8,.95)" strokeWidth="2" />
      <g fill="rgba(28,18,8,.92)">
        {[
          [30, 46, 14, 50],
          [48, 50, 10, 46],
          [62, 44, 18, 52],
          [84, 48, 12, 48],
          [100, 50, 14, 46],
          [118, 46, 20, 50],
          [142, 50, 10, 46],
          [156, 44, 14, 52],
          [174, 48, 22, 48],
          [200, 50, 10, 46],
          [214, 46, 14, 50],
          [232, 44, 22, 52],
          [258, 50, 14, 46],
          [276, 46, 14, 50],
          [294, 48, 20, 48],
          [318, 44, 14, 52],
          [336, 50, 14, 46],
          [354, 46, 20, 50],
        ].map(([x, y, w, h], i) => (
          <rect key={`top-${i}`} x={x} y={y} width={w} height={h} />
        ))}
      </g>
      <rect
        x="170"
        y="106"
        width="22"
        height="50"
        fill="rgba(250,244,232,.95)"
        stroke="rgba(28,18,8,.95)"
        strokeWidth="2"
      />
      <g stroke="rgba(28,18,8,.65)" strokeWidth="1.4" fill="none">
        <path d="M165 100 L 158 92" />
        <path d="M196 100 L 204 92" />
        <path d="M180 96 L 180 86" />
      </g>
      <g fill="rgba(28,18,8,.92)">
        {[
          [30, 170, 18, 48],
          [50, 166, 14, 52],
          [66, 172, 20, 46],
          [90, 170, 14, 48],
          [108, 172, 14, 46],
          [124, 166, 20, 52],
          [148, 170, 14, 48],
          [164, 172, 14, 46],
          [182, 170, 22, 48],
          [208, 166, 14, 52],
          [224, 170, 14, 48],
          [242, 172, 20, 46],
          [266, 170, 14, 48],
          [282, 166, 14, 52],
          [300, 172, 22, 46],
          [326, 170, 14, 48],
          [344, 170, 14, 48],
          [362, 172, 14, 46],
        ].map(([x, y, w, h], i) => (
          <rect key={`bot-${i}`} x={x} y={y} width={w} height={h} />
        ))}
      </g>
      <rect x="0" y="276" width="400" height="44" fill="url(#hatch)" />
    </svg>
  );
}

/** Pier-end angler illustration. */
export function AnglerIllustration() {
  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}
    >
      {SVG_DEFS}
      <rect x="0" y="220" width="400" height="6" fill="rgba(28,18,8,.95)" />
      {[40, 120, 200, 280, 360].map((x) => (
        <line
          key={x}
          x1={x}
          y1="226"
          x2={x}
          y2="280"
          stroke="rgba(28,18,8,.95)"
          strokeWidth="3"
        />
      ))}
      <g fill="rgba(28,18,8,.95)">
        <circle cx="180" cy="180" r="11" />
        <path d="M170 192 L 190 192 L 196 220 L 164 220 Z" />
        <path d="M196 196 L 246 170 L 250 178 L 200 204 Z" />
      </g>
      <line x1="246" y1="174" x2="290" y2="240" stroke="rgba(28,18,8,.85)" strokeWidth="1.5" />
      <g stroke="rgba(28,18,8,.85)" strokeWidth="1.6" fill="none">
        <path d="M0 250 Q 30 240 60 250 T 120 250 T 180 250 T 240 250 T 300 250 T 360 250 T 420 250" />
        <path d="M0 268 Q 30 258 60 268 T 120 268 T 180 268 T 240 268 T 300 268 T 360 268 T 420 268" />
      </g>
      <g fill="rgba(28,18,8,.7)">
        <ellipse cx="290" cy="282" rx="80" ry="14" />
        <path d="M210 282 L 180 270 L 180 294 Z" />
      </g>
      <circle cx="60" cy="60" r="22" fill="none" stroke="rgba(28,18,8,.85)" strokeWidth="2" />
      <g stroke="rgba(28,18,8,.85)" strokeWidth="1.5">
        <line x1="60" y1="22" x2="60" y2="6" />
        <line x1="60" y1="98" x2="60" y2="114" />
        <line x1="22" y1="60" x2="6" y2="60" />
        <line x1="98" y1="60" x2="114" y2="60" />
        <line x1="34" y1="34" x2="22" y2="22" />
        <line x1="86" y1="86" x2="98" y2="98" />
        <line x1="86" y1="34" x2="98" y2="22" />
        <line x1="34" y1="86" x2="22" y2="98" />
      </g>
    </svg>
  );
}

const ILLUSTRATIONS: Record<string, () => ReactNode> = {
  "cephus-haimel": FeatureIllustration,
  "lamp-lighter": LampLighterIllustration,
  "mrs-pennington": PenningtonIllustration,
  "mr-quibble": QuibbleIllustration,
  "reordered-library": LibraryIllustration,
  "pier-end-angler": AnglerIllustration,
};

export function StoryIllustration({ slug }: { slug: string }) {
  const C = ILLUSTRATIONS[slug];
  return C ? <C /> : null;
}
