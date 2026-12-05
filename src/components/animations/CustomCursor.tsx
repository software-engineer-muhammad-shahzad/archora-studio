"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useFinePointer } from "@/hooks/useMediaQuery";

type CursorState = { kind: "default" | "link" | "view" | "drag"; label?: string };

/** Subtle follower cursor. Only mounts for fine pointers; native cursor stays visible. */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  if (!fine || reduced) return null;
  return <Cursor />;
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 420, damping: 38, mass: 0.4 });
  const [state, setState] = useState<CursorState>({ kind: "default" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); setVisible(true); };
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const custom = t?.closest<HTMLElement>("[data-cursor]");
      if (custom) return setState({ kind: (custom.dataset.cursor as CursorState["kind"]) ?? "view", label: custom.dataset.cursorLabel });
      setState(t?.closest("a,button,[role=button],input,textarea,select,label") ? { kind: "link" } : { kind: "default" });
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseover", over, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  const big = state.kind === "view" || state.kind === "drag";
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden mix-blend-difference md:block"
    >
      <motion.div
        animate={{ scale: big ? 1 : state.kind === "link" ? 0.5 : 0.2, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="-ml-12 -mt-12 grid size-24 place-items-center rounded-full bg-white text-[#141414]"
      >
        {big && <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em]">{state.label ?? (state.kind === "drag" ? "Drag" : "View")}</span>}
      </motion.div>
    </motion.div>
  );
}
