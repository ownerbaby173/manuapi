import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
  animate,
} from 'framer-motion';
import { ShieldCheck, Key, Lock, Code2, Fingerprint } from 'lucide-react';

export const EASE = [0.16, 1, 0.3, 1] as const;

export function Counter({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion();
  const count = useMotionValue(reduce ? value : 0);
  const display = useTransform(count, (v) => Math.round(v).toLocaleString('en-US'));

  useEffect(() => {
    if (reduce) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.4, ease: EASE });
    return () => controls.stop();
  }, [value, reduce, count]);

  return <motion.span className={className}>{display}</motion.span>;
}

export function TiltCard({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 160, damping: 22 });
  const sy = useSpring(py, { stiffness: 160, damping: 22 });
  const rotateX = useTransform(sy, [0, 1], [8, -8]);
  const rotateY = useTransform(sx, [0, 1], [-8, 8]);
  const glareX = useTransform(sx, (v) => v * 100);
  const glareY = useTransform(sy, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, rgba(96,165,250,0.16), transparent 65%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      className={`perspective-900 ${className}`}
      initial={reduce ? false : { opacity: 0, y: 32, rotateX: -12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass-panel relative h-full p-6"
      >
        {!reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{ background: glare }}
          />
        )}
        <div className="relative h-full" style={reduce ? undefined : { transform: 'translateZ(26px)' }}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

const CUBE_FACES: { transform: string; icon: React.ReactNode }[] = [
  { transform: 'rotateY(0deg) translateZ(48px)', icon: <ShieldCheck size={30} strokeWidth={1.5} /> },
  { transform: 'rotateY(180deg) translateZ(48px)', icon: <ShieldCheck size={30} strokeWidth={1.5} /> },
  { transform: 'rotateY(90deg) translateZ(48px)', icon: <Key size={30} strokeWidth={1.5} /> },
  { transform: 'rotateY(-90deg) translateZ(48px)', icon: <Lock size={30} strokeWidth={1.5} /> },
  { transform: 'rotateX(90deg) translateZ(48px)', icon: <Code2 size={30} strokeWidth={1.5} /> },
  { transform: 'rotateX(-90deg) translateZ(48px)', icon: <Fingerprint size={30} strokeWidth={1.5} /> },
];

export function SecurityCore() {
  return (
    <div className="perspective-1200 relative h-56 w-56 flex-shrink-0" aria-hidden>
      <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-2xl" />
      <div className="absolute inset-0 preserve-3d">
        <div className="animate-ring-a absolute inset-3 rounded-full border border-blue-400/40" />
        <div className="animate-ring-b absolute -inset-2 rounded-full border border-dashed border-blue-400/25" />
      </div>
      <div className="animate-float-y absolute inset-0 flex items-center justify-center preserve-3d">
        <div className="animate-core-spin relative h-24 w-24 preserve-3d">
          {CUBE_FACES.map((face, i) => (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center border border-blue-400/60 bg-blue-500/10 text-blue-300 shadow-[inset_0_0_22px_rgba(59,130,246,0.3)]"
              style={{ transform: face.transform }}
            >
              {face.icon}
            </div>
          ))}
        </div>
      </div>
      {[18, 34, 52, 68, 82].map((left, i) => (
        <span
          key={i}
          className="animate-particle absolute bottom-6 h-1 w-1 rounded-full bg-blue-300"
          style={{ left: `${left}%`, animationDelay: `${i * 0.8}s` }}
        />
      ))}
    </div>
  );
}

export function Bar3D({ height, index }: { height: number; index: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative flex-1 preserve-3d" style={{ height: `${height}%` }}>
      <motion.div
        className="group absolute inset-0 preserve-3d cursor-pointer"
        initial={reduce ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ type: 'spring', stiffness: 110, damping: 17, delay: 0.4 + index * 0.08 }}
        style={{ transformOrigin: 'bottom' }}
        whileHover={reduce ? undefined : { y: -6 }}
      >
        <div
          className="absolute inset-0 rounded-t-sm bg-gradient-to-t from-blue-700 via-blue-500 to-blue-400 transition-colors group-hover:from-blue-600 group-hover:to-blue-300"
          style={{ transform: 'translateZ(16px)' }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-4 rounded-t-sm bg-blue-300 transition-colors group-hover:bg-blue-200"
          style={{ transform: 'rotateX(90deg)', transformOrigin: 'top' }}
        />
        <div
          className="absolute top-0 right-0 h-full w-4 bg-blue-900 transition-colors group-hover:bg-blue-800"
          style={{ transform: 'rotateY(90deg)', transformOrigin: 'right' }}
        />
      </motion.div>
    </div>
  );
}

export function SuccessRing({ pct }: { pct: number }) {
  const reduce = useReducedMotion();
  const r = 30;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-20 w-20 flex-shrink-0">
      <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90">
        <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(148,163,184,0.15)" strokeWidth="6" />
        <motion.circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke="#34d399"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={reduce ? false : { strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct / 100) }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
        />
      </svg>
      <ShieldCheck size={20} className="absolute inset-0 m-auto text-emerald-400" />
    </div>
  );
}
