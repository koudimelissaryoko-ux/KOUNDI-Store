/**
 * Decorative SVG elements for KOUNDI — groovy 60s modern aesthetic
 * Abstract flowers, organic blobs, concentric rings
 */

import React from 'react';

interface SVGProps {
  color?: string;
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}

/** Classic 8-petal retro daisy — 60s groovy style */
export function RetroFlower({
  color = '#F9A003',
  size = 200,
  opacity = 0.15,
  petals = 8,
  style: extra = {},
}: SVGProps & { size?: number; petals?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{ opacity, display: 'block', flexShrink: 0, ...extra }}
      aria-hidden="true"
    >
      {Array.from({ length: petals }).map((_, i) => (
        <ellipse
          key={i}
          cx="100"
          cy="50"
          rx="22"
          ry="52"
          fill={color}
          transform={`rotate(${i * (360 / petals)} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="30" fill={color} />
    </svg>
  );
}

/** Organic blob shape for soft background depth */
export function OrganicBlob({
  color = '#D45113',
  opacity = 0.1,
  style: extra = {},
  className = '',
}: SVGProps) {
  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      style={{ opacity, display: 'block', ...extra }}
      aria-hidden="true"
    >
      <path
        d="M250,65 C335,25 445,105 458,210 C471,315 400,420 292,444 C184,468 70,400 46,292 C22,184 65,60 162,52 C192,50 221,57 250,65 Z"
        fill={color}
      />
    </svg>
  );
}

/** Second blob variant — slightly different shape */
export function OrganicBlob2({
  color = '#606C38',
  opacity = 0.09,
  style: extra = {},
  className = '',
}: SVGProps) {
  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      style={{ opacity, display: 'block', ...extra }}
      aria-hidden="true"
    >
      <path
        d="M280,80 C370,45 455,130 460,225 C465,320 390,415 285,440 C180,465 75,400 55,300 C35,200 85,80 180,60 C213,53 248,65 280,80 Z"
        fill={color}
      />
    </svg>
  );
}

/** Concentric target rings — iconic groovy retro motif */
export function ConcentricRings({
  color = '#F9A003',
  size = 300,
  opacity = 0.08,
  style: extra = {},
}: SVGProps & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      style={{ opacity, display: 'block', ...extra }}
      aria-hidden="true"
    >
      <circle cx="150" cy="150" r="142" fill="none" stroke={color} strokeWidth="4" />
      <circle cx="150" cy="150" r="112" fill="none" stroke={color} strokeWidth="3.5" />
      <circle cx="150" cy="150" r="82" fill="none" stroke={color} strokeWidth="3" />
      <circle cx="150" cy="150" r="52" fill="none" stroke={color} strokeWidth="3" />
      <circle cx="150" cy="150" r="24" fill={color} />
    </svg>
  );
}

/** Small scattered mini-flowers background pattern */
export function MiniFlowerGrid({
  color = '#F9A003',
  opacity = 0.06,
  style: extra = {},
  className = '',
}: SVGProps) {
  const positions: [number, number][] = [
    [40, 40], [130, 40], [220, 40], [310, 40],
    [85, 115], [175, 115], [265, 115],
    [40, 190], [130, 190], [220, 190], [310, 190],
    [85, 265], [175, 265], [265, 265],
  ];
  return (
    <svg
      viewBox="0 0 350 310"
      className={className}
      style={{ opacity, display: 'block', ...extra }}
      aria-hidden="true"
    >
      {positions.map(([cx, cy], idx) => (
        <g key={idx} transform={`translate(${cx}, ${cy})`}>
          {Array.from({ length: 6 }).map((_, j) => (
            <ellipse
              key={j}
              cx="0"
              cy="-12"
              rx="5"
              ry="12"
              fill={color}
              transform={`rotate(${j * 60})`}
            />
          ))}
          <circle cx="0" cy="0" r="5.5" fill={color} />
        </g>
      ))}
    </svg>
  );
}

/** Decorative half-arc / petal motif for accents */
export function PetalAccent({
  color = '#F9A003',
  size = 120,
  opacity = 0.15,
  style: extra = {},
}: SVGProps & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={{ opacity, display: 'block', ...extra }}
      aria-hidden="true"
    >
      <ellipse cx="60" cy="90" rx="28" ry="60" fill={color} />
      <ellipse cx="90" cy="60" rx="28" ry="60" fill={color} transform="rotate(90 60 60)" />
      <ellipse cx="60" cy="30" rx="28" ry="60" fill={color} transform="rotate(180 60 60)" />
      <ellipse cx="30" cy="60" rx="28" ry="60" fill={color} transform="rotate(270 60 60)" />
      <circle cx="60" cy="60" r="20" fill={color} />
    </svg>
  );
}