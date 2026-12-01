import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import {
  Play,
  Pause,
  RotateCcw,
  Square,
  Circle,
  Triangle,
  Hexagon,
  Minus,
  MousePointer2,
  Pin,
  Link2,
  Unlink,
} from 'lucide-react';

interface Physics2DLabToolProps {
  initialPreset?: 'sandbox' | 'projectile' | 'cradle' | 'ramp' | 'orbit';
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

type ShapeKind = 'box' | 'circle' | 'triangle' | 'hexagon' | 'plank';
type InteractionMode = 'drag' | 'pin' | 'link';

const SHAPE_PALETTE: Array<{
  kind: ShapeKind;
  label: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  { kind: 'box', label: 'Box', Icon: Square },
  { kind: 'circle', label: 'Ball', Icon: Circle },
  { kind: 'triangle', label: 'Triangle', Icon: Triangle },
  { kind: 'hexagon', label: 'Hexagon', Icon: Hexagon },
  { kind: 'plank', label: 'Plank', Icon: Minus },
];

export const Physics2DLabTool: React.FC<Physics2DLabToolProps> = ({
  initialPreset = 'sandbox',
  compact = false,
  onStateChange,
}) => {
  const [preset, setPreset] = useState<
    'sandbox' | 'projectile' | 'cradle' | 'ramp' | 'orbit'
  >(initialPreset);
  const [activeShape, setActiveShape] = useState<ShapeKind>('box');
  const [interactionMode, setInteractionMode] =
    useState<InteractionMode>('drag');
  const [gravity, setGravity] = useState(1.0);
  const [restitution, setRestitution] = useState(0.76);
  const [launchSpeed, setLaunchSpeed] = useState(14);
  const [running, setRunning] = useState(true);
  const [bodyCount, setBodyCount] = useState(0);
  const [constraintCount, setConstraintCount] = useState(0);
  const [isDragOver, setIsDragOver] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const mouseConstraintRef = useRef<Matter.MouseConstraint | null>(null);
  const linkSourceRef = useRef<{
    body: Matter.Body;
    point: Matter.Vector;
  } | null>(null);
  const runningRef = useRef(running);
  const restitutionRef = useRef(restitution);
  const launchSpeedRef = useRef(launchSpeed);
  const activeShapeRef = useRef(activeShape);
  const interactionModeRef = useRef(interactionMode);

  runningRef.current = running;
  restitutionRef.current = restitution;
  launchSpeedRef.current = launchSpeed;
  activeShapeRef.current = activeShape;
  interactionModeRef.current = interactionMode;

  const syncCounts = (engine: Matter.Engine) => {
    setBodyCount(Math.max(0, Matter.Composite.allBodies(engine.world).length - 4));
    const customConstraints = Matter.Composite.allConstraints(
      engine.world
    ).filter((c) => c !== mouseConstraintRef.current?.constraint);
    setConstraintCount(customConstraints.length);
  };

  const createShapeBody = (
    kind: ShapeKind,
    x: number,
    y: number,
    rest: number
  ): Matter.Body => {
    const common = {
      restitution: rest,
      friction: 0.35,
      frictionAir: 0.004,
      render: { fillStyle: kind },
    };
    if (kind === 'circle') return Matter.Bodies.circle(x, y, 18, common);
    if (kind === 'triangle') return Matter.Bodies.polygon(x, y, 3, 21, common);
    if (kind === 'hexagon') return Matter.Bodies.polygon(x, y, 6, 19, common);
    if (kind === 'plank') return Matter.Bodies.rectangle(x, y, 88, 16, common);
    return Matter.Bodies.rectangle(x, y, 34, 34, common);
  };

  const spawnAt = (kind: ShapeKind, x: number, y: number) => {
    const engine = engineRef.current;
    if (!engine) return;
    const body = createShapeBody(kind, x, y, restitutionRef.current);
    Matter.Composite.add(engine.world, body);
    syncCounts(engine);
  };

  const clearUserConstraints = () => {
    const engine = engineRef.current;
    if (!engine) return;
    const toRemove = Matter.Composite.allConstraints(engine.world).filter(
      (c) => c.label === 'user-pin' || c.label === 'user-link'
    );
    for (const c of toRemove) {
      Matter.Composite.remove(engine.world, c);
    }
    linkSourceRef.current = null;
    syncCounts(engine);
  };

  const setupPreset = (
    engine: Matter.Engine,
    mode: 'sandbox' | 'projectile' | 'cradle' | 'ramp' | 'orbit',
    width: number,
    height: number
  ) => {
    linkSourceRef.current = null;
    Matter.World.clear(engine.world, false);
    const walls = [
      Matter.Bodies.rectangle(width / 2, height + 18, width + 60, 36, {
        isStatic: true,
      }),
      Matter.Bodies.rectangle(-18, height / 2, 36, height + 60, {
        isStatic: true,
      }),
      Matter.Bodies.rectangle(width + 18, height / 2, 36, height + 60, {
        isStatic: true,
      }),
      Matter.Bodies.rectangle(width / 2, -18, width + 60, 36, {
        isStatic: true,
      }),
    ];
    Matter.Composite.add(engine.world, walls);

    if (mode === 'sandbox') {
      engine.gravity.y = gravity;
      const shelf = Matter.Bodies.rectangle(width * 0.34, height * 0.56, 180, 14, {
        isStatic: true,
        angle: 0.14,
      });
      const tower = Matter.Composites.stack(
        width * 0.58,
        height - 150,
        3,
        3,
        4,
        4,
        (x: number, y: number) =>
          Matter.Bodies.rectangle(x, y, 32, 32, {
            restitution: restitutionRef.current,
            friction: 0.45,
          })
      );
      const ball = Matter.Bodies.circle(width * 0.25, 65, 19, {
        restitution: restitutionRef.current,
      });
      const hex = Matter.Bodies.polygon(width * 0.42, 48, 6, 20, {
        restitution: restitutionRef.current,
      });
      Matter.Composite.add(engine.world, [shelf, tower, ball, hex]);
    } else if (mode === 'projectile') {
      engine.gravity.y = gravity;
      const targetStack = Matter.Composites.stack(
        width * 0.66,
        height - 180,
        3,
        4,
        4,
        4,
        (x: number, y: number) =>
          Matter.Bodies.rectangle(x, y, 28, 28, {
            restitution: 0.4,
            friction: 0.5,
          })
      );
      const ball = Matter.Bodies.circle(80, height - 60, 17, {
        restitution: restitutionRef.current,
        density: 0.004,
      });
      Matter.Body.setVelocity(ball, {
        x: launchSpeedRef.current,
        y: -launchSpeedRef.current * 0.9,
      });
      Matter.Composite.add(engine.world, [targetStack, ball]);
    } else if (mode === 'cradle') {
      engine.gravity.y = gravity;
      const cradle = Matter.Composites.newtonsCradle(
        width * 0.34,
        60,
        5,
        22,
        160
      );
      Matter.Body.translate(cradle.bodies[0], { x: -110, y: -70 });
      Matter.Composite.add(engine.world, cradle);
    } else if (mode === 'ramp') {
      engine.gravity.y = gravity;
      const ramp1 = Matter.Bodies.rectangle(
        width * 0.35,
        height * 0.42,
        260,
        16,
        { isStatic: true, angle: 0.32 }
      );
      const ramp2 = Matter.Bodies.rectangle(
        width * 0.68,
        height * 0.68,
        240,
        16,
        { isStatic: true, angle: -0.28 }
      );
      const spheres = [
        Matter.Bodies.circle(110, 40, 15, {
          restitution: restitutionRef.current,
        }),
        Matter.Bodies.circle(155, 20, 18, {
          restitution: restitutionRef.current,
        }),
        Matter.Bodies.polygon(200, 30, 6, 17, {
          restitution: restitutionRef.current,
        }),
      ];
      Matter.Composite.add(engine.world, [ramp1, ramp2, ...spheres]);
    } else if (mode === 'orbit') {
      engine.gravity.y = 0;
      const anchor = Matter.Bodies.circle(width / 2, height / 2, 20, {
        isStatic: true,
      });
      const sat1 = Matter.Bodies.circle(width / 2 + 120, height / 2, 12, {
        frictionAir: 0,
        restitution: 1,
      });
      const sat2 = Matter.Bodies.circle(width / 2 - 150, height / 2, 15, {
        frictionAir: 0,
        restitution: 1,
      });
      Matter.Body.setVelocity(sat1, { x: 0, y: -6.5 });
      Matter.Body.setVelocity(sat2, { x: 0, y: 5.5 });
      const spring1 = Matter.Constraint.create({
        bodyA: anchor,
        bodyB: sat1,
        stiffness: 0.008,
        length: 120,
      });
      const spring2 = Matter.Constraint.create({
        bodyA: anchor,
        bodyB: sat2,
        stiffness: 0.006,
        length: 150,
      });
      Matter.Composite.add(engine.world, [
        anchor,
        sat1,
        sat2,
        spring1,
        spring2,
      ]);
    }

    if (mouseConstraintRef.current) {
      Matter.Composite.add(engine.world, mouseConstraintRef.current);
    }
    syncCounts(engine);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 640;
    const isNarrow = window.innerWidth < 640;
    const height = compact ? 280 : isNarrow ? 280 : 380;
    canvas.width = width;
    canvas.height = height;

    const engine = Matter.Engine.create();
    engineRef.current = engine;

    const mouse = Matter.Mouse.create(canvas);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.24,
        render: { visible: false },
      },
    });
    mouseConstraintRef.current = mouseConstraint;

    setupPreset(engine, preset, width, height);

    let raf = 0;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        Matter.Mouse.setScale(mouse, {
          x: canvas.width / rect.width,
          y: canvas.height / rect.height,
        });
      }
      if (runningRef.current) {
        Matter.Engine.update(engine, 1000 / 60);
      }
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const isDark = document.documentElement.classList.contains('dark');
        ctx.fillStyle = isDark ? '#09100E' : '#F4F7F5';
        ctx.fillRect(0, 0, width, height);

        // Subtle coordinate grid
        ctx.strokeStyle = isDark
          ? 'rgba(34,197,94,0.07)'
          : 'rgba(6,95,70,0.065)';
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 32) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += 32) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Draw constraints (mouse tether, distance links, and anchor pins)
        const constraints = Matter.Composite.allConstraints(engine.world);
        for (const c of constraints) {
          if (c === mouseConstraint.constraint && !mouseConstraint.body) {
            continue;
          }
          const pA = Matter.Constraint.pointAWorld(c);
          const pB = Matter.Constraint.pointBWorld(c);
          const isMouse = c === mouseConstraint.constraint;
          const isPin = c.label === 'user-pin';
          const isLink = c.label === 'user-link';

          if (!isPin) {
            ctx.strokeStyle = isMouse
              ? '#D97706'
              : isLink
                ? '#0D9488'
                : isDark
                  ? '#2DD4BF'
                  : '#52796F';
            ctx.lineWidth = isMouse ? 2.2 : isLink ? 2 : 1.5;
            if (isLink) ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(pA.x, pA.y);
            ctx.lineTo(pB.x, pB.y);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          if (isPin || isLink) {
            for (const pt of isPin ? [pB] : [pA, pB]) {
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, isPin ? 5 : 4, 0, Math.PI * 2);
              ctx.fillStyle = isPin ? '#F59E0B' : '#14B8A6';
              ctx.fill();
              ctx.lineWidth = 1.5;
              ctx.strokeStyle = isDark ? '#09100E' : '#FFFFFF';
              ctx.stroke();
            }
          }
        }

        // Draw bodies
        const bodies = Matter.Composite.allBodies(engine.world);
        for (const body of bodies) {
          ctx.beginPath();
          const verts = body.vertices;
          ctx.moveTo(verts[0].x, verts[0].y);
          for (let i = 1; i < verts.length; i++) {
            ctx.lineTo(verts[i].x, verts[i].y);
          }
          ctx.closePath();

          const isGrabbed = mouseConstraint.body === body;
          const isLinkSource = linkSourceRef.current?.body === body;
          if (body.isStatic) {
            ctx.fillStyle = isDark ? '#1A2823' : '#D1FAE5';
            ctx.strokeStyle = isDark ? '#2DD4BF' : '#065F46';
          } else if (isGrabbed || isLinkSource) {
            ctx.fillStyle = '#D97706';
            ctx.strokeStyle = '#FEF3C7';
          } else {
            ctx.fillStyle = isDark ? '#22C55E' : '#065F46';
            ctx.strokeStyle = isDark ? '#A3E635' : '#112E21';
          }
          ctx.fill();
          ctx.lineWidth = isLinkSource ? 2.5 : 1.5;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      Matter.Mouse.clearSourceEvents(mouse);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      mouseConstraintRef.current = null;
    };
  }, [preset, compact]);

  useEffect(() => {
    if (mouseConstraintRef.current) {
      mouseConstraintRef.current.collisionFilter.mask =
        interactionMode === 'drag' ? 0xffffffff : 0;
    }
    if (interactionMode !== 'link') {
      linkSourceRef.current = null;
    }
  }, [interactionMode]);

  useEffect(() => {
    if (engineRef.current && preset !== 'orbit') {
      engineRef.current.gravity.y = gravity;
    }
    onStateChange?.(
      `Matter.js 2D Sandbox (${preset}), mode=${interactionMode}, bodies=${bodyCount}, constraints=${constraintCount}, gravity=${gravity.toFixed(1)}g, restitution=${restitution.toFixed(2)}`
    );
  }, [
    gravity,
    restitution,
    preset,
    interactionMode,
    bodyCount,
    constraintCount,
    onStateChange,
  ]);

  const toLocalPoint = (body: Matter.Body, wx: number, wy: number) =>
    Matter.Vector.rotate(
      { x: wx - body.position.x, y: wy - body.position.y },
      -body.angle
    );

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const engine = engineRef.current;
    const canvas = canvasRef.current;
    if (!engine || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    const hit = Matter.Query.point(Matter.Composite.allBodies(engine.world), {
      x,
      y,
    });
    const dynamicHit = hit.find((b) => !b.isStatic) ?? hit[0];

    if (interactionModeRef.current === 'pin') {
      if (dynamicHit && !dynamicHit.isStatic) {
        const existingPin = Matter.Composite.allConstraints(engine.world).find(
          (c) => c.label === 'user-pin' && c.bodyB === dynamicHit
        );
        if (existingPin) {
          Matter.Composite.remove(engine.world, existingPin);
        } else {
          const pin = Matter.Constraint.create({
            pointA: { x, y },
            bodyB: dynamicHit,
            pointB: toLocalPoint(dynamicHit, x, y),
            length: 0,
            stiffness: 0.92,
            damping: 0.05,
            label: 'user-pin',
          });
          Matter.Composite.add(engine.world, pin);
        }
        syncCounts(engine);
      }
      return;
    }

    if (interactionModeRef.current === 'link') {
      const source = linkSourceRef.current;
      if (!source) {
        if (dynamicHit && !dynamicHit.isStatic) {
          linkSourceRef.current = {
            body: dynamicHit,
            point: toLocalPoint(dynamicHit, x, y),
          };
        }
        return;
      }

      const startWorld = Matter.Vector.add(
        source.body.position,
        Matter.Vector.rotate(source.point, source.body.angle)
      );
      const dist = Math.max(
        12,
        Math.hypot(x - startWorld.x, y - startWorld.y)
      );

      if (dynamicHit && dynamicHit !== source.body) {
        const link = Matter.Constraint.create({
          bodyA: source.body,
          pointA: source.point,
          bodyB: dynamicHit,
          pointB: toLocalPoint(dynamicHit, x, y),
          length: dist,
          stiffness: 0.45,
          damping: 0.04,
          label: 'user-link',
        });
        Matter.Composite.add(engine.world, link);
      } else if (!dynamicHit) {
        const link = Matter.Constraint.create({
          bodyA: source.body,
          pointA: source.point,
          pointB: { x, y },
          length: dist,
          stiffness: 0.45,
          damping: 0.04,
          label: 'user-link',
        });
        Matter.Composite.add(engine.world, link);
      }
      linkSourceRef.current = null;
      syncCounts(engine);
      return;
    }

    // In drag mode: spawn selected shape if click lands on empty space
    if (hit.length === 0) {
      spawnAt(activeShapeRef.current, x, y);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const kind =
      (e.dataTransfer.getData('text/plain') as ShapeKind) || activeShape;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    spawnAt(kind, x, y);
  };

  return (
    <div className="flex flex-col gap-2.5 h-full">
      {/* Presets & Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-nowrap overflow-x-auto max-w-full p-[3px] rounded-xl apple-subsurface gap-0.5">
          {(
            [
              { id: 'sandbox', label: 'Sandbox' },
              { id: 'projectile', label: 'Projectile' },
              { id: 'cradle', label: 'Cradle' },
              { id: 'ramp', label: 'Inclined Ramp' },
              { id: 'orbit', label: 'Circular Tension' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreset(item.id)}
              className="px-2.5 py-1 text-xs font-medium rounded-[9px] transition-all whitespace-nowrap shrink-0"
              style={{
                backgroundColor:
                  preset === item.id ? 'var(--bg-surface)' : 'transparent',
                color:
                  preset === item.id
                    ? 'var(--color-cta)'
                    : 'var(--text-muted)',
                boxShadow: preset === item.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            {running ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            {running ? 'Pause' : 'Run'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (engineRef.current && canvasRef.current) {
                setupPreset(
                  engineRef.current,
                  preset,
                  canvasRef.current.width,
                  canvasRef.current.height
                );
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Drag, Pin & Distance Constraint Toolbar + Shape Palette */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl apple-subsurface">
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center p-[2px] rounded-xl apple-surface gap-0.5 mr-1">
            {(
              [
                { id: 'drag', label: 'Drag / Drop', Icon: MousePointer2 },
                { id: 'pin', label: 'Pin Pivot', Icon: Pin },
                { id: 'link', label: 'Distance Link', Icon: Link2 },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = interactionMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setInteractionMode(id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-[9px] transition-all whitespace-nowrap shrink-0 ${
                    active ? 'apple-cta' : ''
                  }`}
                  style={
                    active
                      ? undefined
                      : {
                          backgroundColor: 'transparent',
                          color: 'var(--text-muted)',
                        }
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </div>

          {SHAPE_PALETTE.map(({ kind, label, Icon }) => {
            const active = activeShape === kind;
            return (
              <button
                key={kind}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', kind);
                  setActiveShape(kind);
                }}
                onClick={() => {
                  setActiveShape(kind);
                  setInteractionMode('drag');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-xl border cursor-grab active:cursor-grabbing whitespace-nowrap shrink-0 transition-colors"
                style={{
                  backgroundColor: active
                    ? 'var(--color-cta-soft)'
                    : 'var(--bg-surface)',
                  borderColor: active
                    ? 'var(--color-cta)'
                    : 'var(--border-subtle)',
                  color: active ? 'var(--color-cta)' : 'var(--text-main)',
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {constraintCount > 0 && (
            <button
              type="button"
              onClick={clearUserConstraints}
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-lg border whitespace-nowrap"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              <Unlink className="w-3 h-3" />
              Clear Pins ({constraintCount})
            </button>
          )}
          <span
            className="text-[11px] font-mono tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            Bodies: {bodyCount}
          </span>
        </div>
      </div>

      {/* Physics Canvas */}
      <div
        className="rounded-2xl border overflow-hidden relative transition-colors"
        style={{
          borderColor: isDragOver
            ? 'var(--color-cta)'
            : 'var(--border-subtle)',
        }}
      >
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          data-testid="physics-2d-canvas"
          className="block w-full cursor-grab active:cursor-grabbing touch-none"
        />
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="p-2.5 rounded-xl apple-surface">
          <div
            className="text-xs font-medium mb-1"
            style={{ color: 'var(--text-muted)' }}
          >
            Gravity: {gravity.toFixed(2)} g
          </div>
          <input
            type="range"
            aria-label="Gravity multiplier"
            min={0}
            max={2.5}
            step={0.05}
            value={gravity}
            onChange={(e) => setGravity(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="p-2.5 rounded-xl apple-surface">
          <div
            className="text-xs font-medium mb-1"
            style={{ color: 'var(--text-muted)' }}
          >
            Restitution (e): {restitution.toFixed(2)}
          </div>
          <input
            type="range"
            aria-label="Restitution coefficient"
            min={0.1}
            max={1}
            step={0.05}
            value={restitution}
            onChange={(e) => setRestitution(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="p-2.5 rounded-xl apple-surface">
          <div
            className="text-xs font-medium mb-1"
            style={{ color: 'var(--text-muted)' }}
          >
            Launch Speed: {launchSpeed} m/s
          </div>
          <input
            type="range"
            aria-label="Projectile launch speed"
            min={6}
            max={24}
            step={1}
            value={launchSpeed}
            onChange={(e) => setLaunchSpeed(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {preset === 'projectile' && (
        <div
          className="px-3 py-2 rounded-xl apple-subsurface flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums"
          style={{ color: 'var(--text-main)' }}
        >
          <span>θ ≈ 42° · v₀ = {launchSpeed} m/s · g = {(gravity * 9.81).toFixed(2)} m/s²</span>
          <span style={{ color: 'var(--color-primary)' }}>
            R = v₀²sin(2θ)/g ≈{' '}
            {gravity > 0.05
              ? `${((launchSpeed * launchSpeed * Math.sin((84 * Math.PI) / 180)) / (gravity * 9.81)).toFixed(2)} m`
              : '∞'}{' '}
            · Hₘₐₓ ≈{' '}
            {gravity > 0.05
              ? `${(Math.pow(launchSpeed * Math.sin((42 * Math.PI) / 180), 2) / (2 * gravity * 9.81)).toFixed(2)} m`
              : '∞'}
          </span>
        </div>
      )}
    </div>
  );
};
