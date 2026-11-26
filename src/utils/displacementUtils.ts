/**
 * Utilities for creating SVG displacement maps and chromatic aberration filters.
 * Ported from vanilla JS into TypeScript/ESM module for the Java Practice Platform.
 */

export interface DisplacementMapOptions {
  height: number;
  width: number;
  radius: number;
  depth: number;
}

export function getDisplacementMap({ height, width, radius, depth }: DisplacementMapOptions): string {
  const safeRadius = Math.max(1, radius);
  const safeDepth = Math.max(1, depth);
  const safeHeight = Math.max(10, height);
  const safeWidth = Math.max(10, width);

  const y1 = Math.ceil((safeRadius / safeHeight) * 15);
  const y2 = Math.floor(100 - (safeRadius / safeHeight) * 15);
  const x1 = Math.ceil((safeRadius / safeWidth) * 15);
  const x2 = Math.floor(100 - (safeRadius / safeWidth) * 15);

  const innerWidth = Math.max(0, safeWidth - 2 * safeDepth);
  const innerHeight = Math.max(0, safeHeight - 2 * safeDepth);

  const svg = `<svg height="${safeHeight}" width="${safeWidth}" viewBox="0 0 ${safeWidth} ${safeHeight}" xmlns="http://www.w3.org/2000/svg">
    <style>
      .mix { mix-blend-mode: screen; }
    </style>
    <defs>
      <linearGradient id="Y" x1="0" x2="0" y1="${y1}%" y2="${y2}%">
        <stop offset="0%" stop-color="#0F0" />
        <stop offset="100%" stop-color="#000" />
      </linearGradient>
      <linearGradient id="X" x1="${x1}%" x2="${x2}%" y1="0" y2="0">
        <stop offset="0%" stop-color="#F00" />
        <stop offset="100%" stop-color="#000" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" height="${safeHeight}" width="${safeWidth}" fill="#808080" />
    <g filter="blur(2px)">
      <rect x="0" y="0" height="${safeHeight}" width="${safeWidth}" fill="#000080" />
      <rect x="0" y="0" height="${safeHeight}" width="${safeWidth}" fill="url(#Y)" class="mix" />
      <rect x="0" y="0" height="${safeHeight}" width="${safeWidth}" fill="url(#X)" class="mix" />
      <rect
        x="${safeDepth}"
        y="${safeDepth}"
        height="${innerHeight}"
        width="${innerWidth}"
        fill="#808080"
        rx="${safeRadius}"
        ry="${safeRadius}"
        filter="blur(${safeDepth}px)"
      />
    </g>
  </svg>`;

  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

export interface DisplacementFilterOptions extends DisplacementMapOptions {
  strength?: number;
  chromaticAberration?: number;
}

export function getDisplacementFilter({
  height,
  width,
  radius,
  depth,
  strength = 100,
  chromaticAberration = 0,
}: DisplacementFilterOptions): string {
  const displacementMapUrl = getDisplacementMap({ height, width, radius, depth });

  const svg = `<svg height="${height}" width="${width}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="displace" color-interpolation-filters="sRGB">
        <feImage x="0" y="0" height="${height}" width="${width}" href="${displacementMapUrl}" result="displacementMap" />
        <feDisplacementMap
          transform-origin="center"
          in="SourceGraphic"
          in2="displacementMap"
          scale="${strength + chromaticAberration * 2}"
          xChannelSelector="R"
          yChannelSelector="G"
        />
        <feColorMatrix
          type="matrix"
          values="1 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 1 0"
          result="displacedR"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="displacementMap"
          scale="${strength + chromaticAberration}"
          xChannelSelector="R"
          yChannelSelector="G"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0
                  0 1 0 0 0
                  0 0 0 0 0
                  0 0 0 1 0"
          result="displacedG"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="displacementMap"
          scale="${strength}"
          xChannelSelector="R"
          yChannelSelector="G"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0
                  0 0 0 0 0
                  0 0 1 0 0
                  0 0 0 1 0"
          result="displacedB"
        />
        <feBlend in="displacedR" in2="displacedG" mode="screen"/>
        <feBlend in2="displacedB" mode="screen"/>
      </filter>
    </defs>
  </svg>`;

  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg) + '#displace';
}

// Attach to window for the web component compatibility
if (typeof window !== 'undefined') {
  (window as unknown as { DisplacementUtils: unknown }).DisplacementUtils = {
    getDisplacementMap,
    getDisplacementFilter,
  };
}
