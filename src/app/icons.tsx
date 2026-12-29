const strokes = {
  external: "M5 19 19 5M6 5h13v13",
  down: "M12 4v16m-7-7 7 7 7-7",
  up: "M12 20V4m-7 7 7-7 7 7",
  moon: "M20.9 14.1A9.1 9.1 0 0 1 9.9 3.1a9.1 9.1 0 1 0 11 11Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4",
  menu: "M3 8h18M3 16h18",
  close: "m5 5 14 14M5 19 19 5",
  plus: "M4 12h16M12 4v16",
  basketball: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM5 5l14 14M5 19 19 5M2.4 9.2a10 10 0 0 1 12.4 12.4M9.2 2.4a10 10 0 0 0 12.4 12.4",
  football: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 7l4.8 3.5-1.9 5.6H9.1l-1.9-5.6L12 7Zm0 0V3L9 2.5M12 3l3-.5M7.2 10.5l-4-1.3L2 12m14.8-1.5 4-1.3L22 12m-7.1 4.1 2.5 3.4 2.7-1.7m-11-1.7-2.5 3.4-2.7-1.7",
  coffee: "M3 8h14v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm14 1h2a3 3 0 0 1 0 6h-2M6 2v2m4-2v2m4-2v2",
  cello: "M12 2v15m-1-15h2m-3 3h4m-2 16v1M10 8C7 6 5 10 8 12c1 1 .4 2-1 3-2 3 .1 6 5 6s7-3 5-6c-1.4-1-2-2-1-3 3-2 1-6-2-4m-4 8h4M21 3l-1 18",
  music: "M9 17V5l12-2v12M9 9l12-2M9 17c0 4-7 6-7 2 0-3 7-5 7-2Zm12-2c0 4-7 6-7 2 0-3 7-5 7-2Z",
  award: "M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM7.7 14.6 6 22l6-3 6 3-1.7-7.4M9 9l2 2 4-4",
  guitar: "M13 8c-2-2-5-1-6 2-.3 1-1 1.5-2 1.8-3 .8-4 4.3-.7 7.6 3.4 3.4 6.9 2.4 7.8-.6.3-1 1-1.7 2-2 3-1 3.9-4 .9-6.8M11 13l8-8m-1 1 1-3 2-1 1 1-1 2-3 1Zm-6.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM6 16l2 2",
  audio: "M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c6 5 6 15 0 20-6-5-6-15 0-20Z",
};

export type IconName = keyof typeof strokes;

export function Icon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} className={className} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={strokes[name]} />
    </svg>
  );
}
