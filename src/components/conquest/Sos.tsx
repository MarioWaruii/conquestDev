import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, CircleDot, Droplets, Wind, X } from "lucide-react";

type Mode = null | "breathe" | "ripple" | "pebble";

export function Sos({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<Mode>(null);
  return (
    <div className="flex flex-col gap-3">
        <button type="button" className="flex items-center gap-2 self-start rounded-lg border border-line bg-pale px-4 py-3 text-sm font-semibold text-plum" onClick={onClose}>
          <X size={16} /> Close SOS
        </button>
        <p className="text-xs font-bold tracking-widest text-purple">SOS · FREE SUPPORT</p>
        <h1 className="font-display text-4xl leading-none text-ink">
          {mode === "breathe" ? "Gentle breathing" : mode === "ripple" ? "Ripple Pond" : mode === "pebble" ? "Pebble Garden" : "Take a moment"}
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          If there is immediate danger, contact local emergency services. SOS is not emergency care or medical treatment.
        </p>
        {!mode && (
          <div className="flex flex-col gap-2">
            <Quiet icon={<Wind size={18} className="text-purple" />} label="Gentle breathing" onClick={() => setMode("breathe")} />
            <Quiet icon={<Droplets size={18} className="text-purple" />} label="Ripple Pond" onClick={() => setMode("ripple")} />
            <Quiet icon={<CircleDot size={18} className="text-purple" />} label="Pebble Garden" onClick={() => setMode("pebble")} />
          </div>
        )}
        {mode && (
          <button type="button" className="flex items-center gap-2 self-start text-sm font-semibold text-purple" onClick={() => setMode(null)}>
            <ArrowLeft size={16} /> Back to activities
          </button>
        )}
        {mode === "breathe" && <Breath />}
        {mode === "ripple" && <Ripple />}
        {mode === "pebble" && <Pebbles />}
    </div>
  );
}

  function Quiet({ icon, label, onClick }: { icon: ReactNode; label: string; onClick: () => void }) {
    return (
        <button type="button" onClick={onClick} className="flex min-h-12 items-center gap-3 rounded-lg border border-line bg-pale px-4 py-3 text-left text-sm font-semibold text-plum">
          {icon}
          <span>{label}</span>
        </button>
        );
}

        function Breath() {
  const [phase, setPhase] = useState<"in" | "out">("in");
  useEffect(() => {
    const t = setInterval(() => setPhase((p) => (p === "in" ? "out" : "in")), 4000);
    return () => clearInterval(t);
  }, []);
        return (
        <div className="flex flex-col items-center gap-4 rounded-lg bg-plum px-6 py-8 text-center">
          <div
            className="grid size-40 place-items-center rounded-full bg-purple text-mist transition-transform duration-[4000ms] ease-in-out"
            style={{ transform: phase === "in" ? "scale(1)" : "scale(0.62)" }}
          >
            <span className="text-sm font-semibold">{phase === "in" ? "In" : "Out"}</span>
          </div>
          <p className="text-2xl text-white">{phase === "in" ? "Breathe in gently" : "Breathe out gently"}</p>
          <p className="text-sm text-mist">Go at your own pace. No breath holds.</p>
        </div>
        );
}

        function Ripple() {
  const frameRef = useRef(0);
        const ref = useRef<HTMLCanvasElement>(null);
          const rings = useRef<{ x: number; y: number; t: number }[]>([]);
  useEffect(() => {
    const canvas = ref.current;
          if (!canvas) return;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          let frame = 0;
          let id = 0;
    const draw = () => {
            frame += 1;
          frameRef.current = frame;
          const w = canvas.width;
          const h = canvas.height;
          ctx.fillStyle = "#240046";
          ctx.fillRect(0, 0, w, h);
      rings.current = rings.current.filter((r) => frame - r.t < 90);
          for (const r of rings.current) {
        const age = frame - r.t;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 8 + age * 2.2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 158, 0, ${Math.max(0, 1 - age / 90)})`;
          ctx.lineWidth = 2;
          ctx.stroke();
      }
          id = requestAnimationFrame(draw);
    };
          id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, []);
          return (
          <div className="overflow-hidden rounded-lg bg-plum">
            <p className="px-4 pt-4 text-sm text-mist">Tap the water. There is no score.</p>
            <canvas
              ref={ref}
              width={640}
              height={420}
              className="h-72 w-full touch-none"
              onPointerDown={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                rings.current.push({
                  x: ((e.clientX - rect.left) / rect.width) * 640,
                  y: ((e.clientY - rect.top) / rect.height) * 420,
                  t: frameRef.current,
                });
              }}
            />
          </div>
          );
}

          function Pebbles() {
  const [stones, setStones] = useState<{ x: number; y: number; id: number }[]>([]);
          return (
          <div className="rounded-lg bg-plum p-4">
            <p className="mb-3 text-sm text-mist">Tap to place a pebble. Tap a pebble to lift it. No score, no timer.</p>
            <div
              className="relative h-72 w-full overflow-hidden rounded-lg bg-purple"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const hit = stones.find((s) => Math.hypot(s.x - x, s.y - y) < 18);
                if (hit) setStones((prev) => prev.filter((s) => s.id !== hit.id));
                else setStones((prev) => [...prev, { x, y, id: Date.now() }]);
              }}
            >
              {stones.map((s) => (
                <span
                  key={s.id}
                  className="absolute size-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber shadow-md"
                  style={{ left: s.x, top: s.y }}
                />
              ))}
            </div>
          </div>
          );
}
