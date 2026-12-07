'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const TILT = (Math.atan2(115, 330) * 180) / Math.PI;

/**
 * Generates one continuous smooth S-curve SVG path spanning the content height
 * so the marker stays centered vertically in the viewport while scrolling.
 */
function buildContinuousPath(width: number, height: number, viewportH: number) {
  const padX = Math.max(40, Math.min(100, width * 0.08));
  const leftX = padX;
  const rightX = Math.max(leftX + 40, width - padX);
  const midX = (leftX + rightX) / 2;

  const yStart = Math.round(viewportH * 0.54);
  const yEnd = Math.max(yStart + 240, Math.round(height - viewportH * 0.32));
  const spanY = yEnd - yStart;

  const segments = Math.max(4, Math.round(spanY / 680));
  const stepY = spanY / segments;

  let d = `M ${rightX} ${yStart.toFixed(1)}`;
  let fromLeft = false;

  for (let i = 0; i < segments; i++) {
    const y0 = yStart + i * stepY;
    const y1 = yStart + (i + 1) * stepY;
    const targetX = fromLeft ? rightX : leftX;
    const startX = fromLeft ? leftX : rightX;
    const cp1X = startX + (midX - startX) * 0.35;
    const cp2X = targetX + (midX - targetX) * 0.35;
    const cp1Y = y0 + stepY * 0.42;
    const cp2Y = y0 + stepY * 0.58;

    d += ` C ${cp1X.toFixed(1)} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(1)}, ${targetX.toFixed(1)} ${y1.toFixed(1)}`;
    fromLeft = !fromLeft;
  }

  return { d, yStart, yEnd };
}

/**
 * Finds the path arc-length whose Y coordinate matches targetY (since Y increases monotonically).
 */
function findLengthAtY(path: SVGPathElement, totalLen: number, targetY: number): number {
  let lo = 0;
  let hi = totalLen;
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) * 0.5;
    if (path.getPointAtLength(mid).y < targetY) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}

export default function ScrollContrastArrow() {
  const pathname = usePathname();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const trailRef = useRef<SVGPathElement | null>(null);
  const planeRef = useRef<SVGGElement | null>(null);
  const gradRef = useRef<SVGLinearGradientElement | null>(null);

  useEffect(() => {
    if (pathname !== '/') return;
    const svg = svgRef.current;
    const trail = trailRef.current;
    const plane = planeRef.current;
    const grad = gradRef.current;
    const container = svg?.parentElement;
    if (!svg || !trail || !plane || !grad || !container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let totalLen = 0;
    let yMin = 0;
    let yMax = 0;
    let containerTop = 0;
    let shownLen = 0;
    let initialized = false;
    let rafId = 0;

    const updatePosition = () => {
      rafId = 0;
      if (totalLen <= 0) return;

      const viewportCenterInContainer =
        window.scrollY + window.innerHeight * 0.54 - containerTop;
      const clampedY = Math.min(yMax, Math.max(yMin, viewportCenterInContainer));
      const targetLen = findLengthAtY(trail, totalLen, clampedY);

      if (!initialized || reduceMotion) {
        shownLen = targetLen;
        initialized = true;
      } else {
        shownLen = shownLen + (targetLen - shownLen) * 0.35;
        const minY = Math.min(yMax, Math.max(yMin, clampedY - 18));
        const maxY = Math.min(yMax, Math.max(yMin, clampedY + 18));
        const currentY = trail.getPointAtLength(Math.min(totalLen, Math.max(0, shownLen))).y;
        if (currentY < minY) {
          shownLen = findLengthAtY(trail, totalLen, minY);
        } else if (currentY > maxY) {
          shownLen = findLengthAtY(trail, totalLen, maxY);
        }
      }

      const len = Math.min(totalLen, Math.max(0, shownLen));
      const pt = trail.getPointAtLength(len);
      const ahead = trail.getPointAtLength(Math.min(totalLen, len + 2));
      const behind = trail.getPointAtLength(Math.max(0, len - 2));
      const ang = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI - TILT;

      plane.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang})`);
      trail.style.strokeDashoffset = `${totalLen - len}`;

      if (!reduceMotion && Math.abs(targetLen - shownLen) >= 0.5) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const build = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;

      containerTop = container.getBoundingClientRect().top + window.scrollY;

      const { d, yStart, yEnd } = buildContinuousPath(w, h, window.innerHeight);
      yMin = yStart;
      yMax = yEnd;
      trail.setAttribute('d', d);
      totalLen = trail.getTotalLength();
      trail.style.strokeDasharray = `${totalLen}`;

      grad.setAttribute('x1', `${w}`);
      grad.setAttribute('y1', '0');
      grad.setAttribute('x2', '0');
      grad.setAttribute('y2', `${h}`);
      scheduleFrame();
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(container);
    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', build, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', build);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [pathname]);

  if (pathname !== '/') {
    return null;
  }

  return (
    <svg
      ref={svgRef}
      className="flight-svg pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      style={{ zIndex: 2 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient ref={gradRef} id="trailGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id="pPurple" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b0764" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="pPink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>

      <path
        ref={trailRef}
        className="trail"
        fill="none"
        stroke="url(#trailGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />

      <g
        ref={planeRef}
        className="plane"
        style={{ filter: 'drop-shadow(0 8px 8px rgba(124, 58, 237, 0.35))' }}
      >
        <svg width="60" height="39" viewBox="0 0 330 215" x="-30" y="-19.5" overflow="visible">
          <polygon points="225,0 0,35 25,215 235,48" fill="url(#pPink)" />
          <polygon points="330,160 235,48 25,215" fill="url(#pPurple)" />
        </svg>
      </g>
    </svg>
  );
}
