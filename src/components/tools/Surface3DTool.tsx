import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { evaluateAtX, simpsonIntegral } from '../../utils/mathEngine';
import {
  applyStudioEnvironment,
  createStudioRenderer,
  detectSoftwareWebGL,
} from '../../utils/threeHelpers';
import { ChevronDown, ChevronUp } from 'lucide-react';

export type Vector3DMode = 'revolution' | 'vectors';

interface Surface3DToolProps {
  initialMode?: Vector3DMode;
  initialFormula?: string;
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

const REVOLUTION_PRESETS = [
  { label: 'Cone y = 0.5x + 0.4', formula: '0.5 * x + 0.4', a: 0, b: 3 },
  { label: 'Paraboloid y = √x', formula: 'sqrt(max(0.01, x))', a: 0, b: 3.5 },
  { label: 'Horn y = 0.25x² + 0.4', formula: '0.25 * x^2 + 0.4', a: 0, b: 2.5 },
  { label: 'Vase y = 1.1 + 0.4sin(2x)', formula: '1.1 + 0.4 * sin(2 * x)', a: 0, b: 3.2 },
];

export const Surface3DTool: React.FC<Surface3DToolProps> = ({
  initialMode = 'revolution',
  initialFormula = '0.5 * x + 0.4',
  compact = false,
  onStateChange,
}) => {
  const [mode, setMode] = useState<Vector3DMode>(initialMode);
  const [formula, setFormula] = useState(initialFormula);
  const [boundA, setBoundA] = useState(0);
  const [boundB, setBoundB] = useState(3);
  const [wireframe, setWireframe] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);
  const [formulaError, setFormulaError] = useState<string | null>(null);

  // 3D Vector inputs (TIE Form VI 1.1(h))
  const [vecA, setVecA] = useState<[number, number, number]>([2, 1, 0]);
  const [vecB, setVecB] = useState<[number, number, number]>([0, 2, 1]);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneApiRef = useRef<{
    rebuildRevolution: (expr: string, a: number, b: number, wf: boolean) => boolean;
    rebuildVectors: (a: [number, number, number], b: [number, number, number]) => void;
    setMode: (m: Vector3DMode) => void;
    setWireframe: (wf: boolean) => void;
    resetView: (m: Vector3DMode) => void;
  } | null>(null);

  const volumeStats = useMemo(() => {
    const lo = Math.min(boundA, boundB);
    const hi = Math.max(boundA, boundB);
    const sqIntegral = simpsonIntegral(`(${formula})^2`, lo, hi, 180);
    const volume = sqIntegral !== null ? Math.PI * sqIntegral : null;
    return { lo, hi, volume };
  }, [formula, boundA, boundB]);

  const vectorStats = useMemo(() => {
    const [ax, ay, az] = vecA;
    const [bx, by, bz] = vecB;
    const dot = ax * bx + ay * by + az * bz;
    const cx = ay * bz - az * by;
    const cy = az * bx - ax * bz;
    const cz = ax * by - ay * bx;
    const magA = Math.hypot(ax, ay, az);
    const magB = Math.hypot(bx, by, bz);
    const magCross = Math.hypot(cx, cy, cz);
    const cosTheta =
      magA > 1e-6 && magB > 1e-6
        ? Math.max(-1, Math.min(1, dot / (magA * magB)))
        : 1;
    const angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;
    return { dot, cross: [cx, cy, cz] as [number, number, number], magA, magB, magCross, angleDeg };
  }, [vecA, vecB]);

  useEffect(() => {
    if (mode === 'revolution') {
      onStateChange?.(
        `Solid of Revolution y = ${formula} on [${volumeStats.lo.toFixed(1)}, ${volumeStats.hi.toFixed(1)}], V = ${volumeStats.volume !== null ? volumeStats.volume.toFixed(3) : 'N/A'}`
      );
    } else {
      onStateChange?.(
        `3D Vectors a=(${vecA.join(',')}), b=(${vecB.join(',')}), a·b=${vectorStats.dot.toFixed(2)}, |a×b|=${vectorStats.magCross.toFixed(2)}, θ=${vectorStats.angleDeg.toFixed(1)}°`
      );
    }
  }, [mode, formula, volumeStats, vecA, vecB, vectorStats, onStateChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = createStudioRenderer(isSoftwareGl);
    const width = container.clientWidth || 640;
    const height = container.clientHeight || (compact ? 330 : 480);
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0x0e1714;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.025);
    const envTex = applyStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(5.4, 3.8, 6.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3;
    controls.maxDistance = 22;
    controls.target.set(1.4, 0, 0);

    const hemi = new THREE.HemisphereLight(0xd1fae5, 0x16241e, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.85);
    keyLight.position.set(7, 10, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 0.75);
    rimLight.position.set(-6, 4, -7);
    scene.add(rimLight);

    const grid = new THREE.GridHelper(10, 20, 0x22c55e, 0x1f2d28);
    grid.position.y = -2.2;
    scene.add(grid);

    const axesHelper = new THREE.AxesHelper(3.8);
    scene.add(axesHelper);

    const revGroup = new THREE.Group();
    const vecGroup = new THREE.Group();
    scene.add(revGroup);
    scene.add(vecGroup);

    let latheMesh: THREE.Mesh | null = null;
    let latheWire: THREE.Mesh | null = null;
    let profileLine: THREE.Line | null = null;

    const revMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.28,
      metalness: 0.25,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.84,
      wireframe: false,
    });
    const revWireMat = new THREE.MeshBasicMaterial({
      color: 0xd1fae5,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const profileMat = new THREE.LineBasicMaterial({ color: 0xf59e0b });

    const parallelogramMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
    });

    let frameId = 0;
    let cooldownId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        controls.update();
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) {
          cooldownId = window.setTimeout(done, 24);
        } else {
          done();
        }
      });
    };

    const disposeGroupChildren = (group: THREE.Group) => {
      while (group.children.length > 0) {
        const child = group.children[0];
        group.remove(child);
        child.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.geometry) {
            mesh.geometry.dispose();
          }
        });
      }
    };

    const rebuildRevolution = (
      expr: string,
      a: number,
      b: number,
      wf: boolean
    ): boolean => {
      const lo = Math.min(a, b);
      const hi = Math.max(a, b);
      if (Math.abs(hi - lo) < 0.1) return false;

      const samples = 44;
      const points: THREE.Vector2[] = [];
      const linePts: THREE.Vector3[] = [];
      for (let i = 0; i <= samples; i++) {
        const x = lo + ((hi - lo) * i) / samples;
        const val = evaluateAtX(expr, x);
        if (val === null) return false;
        const radius = Math.max(0.01, Math.min(3.5, Math.abs(val)));
        points.push(new THREE.Vector2(radius, x));
        linePts.push(new THREE.Vector3(x, val, 0));
      }

      disposeGroupChildren(revGroup);
      // LatheGeometry rotates around Y; rotating -90° on Z maps Y -> +X axis of revolution
      const latheGeo = new THREE.LatheGeometry(points, 36);
      latheGeo.rotateZ(-Math.PI / 2);

      revMat.wireframe = wf;
      latheMesh = new THREE.Mesh(latheGeo, revMat);
      revGroup.add(latheMesh);

      latheWire = new THREE.Mesh(latheGeo, revWireMat);
      latheWire.visible = !wf;
      revGroup.add(latheWire);

      const profGeo = new THREE.BufferGeometry().setFromPoints(linePts);
      profileLine = new THREE.Line(profGeo, profileMat);
      revGroup.add(profileLine);

      // X-axis spindle rod
      const axisGeo = new THREE.CylinderGeometry(0.02, 0.02, Math.max(5, hi - lo + 1.4), 10);
      axisGeo.rotateZ(-Math.PI / 2);
      const axisMesh = new THREE.Mesh(
        axisGeo,
        new THREE.MeshBasicMaterial({ color: 0x94a3b8 })
      );
      axisMesh.position.set((lo + hi) / 2, 0, 0);
      revGroup.add(axisMesh);

      requestRender();
      return true;
    };

    const rebuildVectors = (
      a: [number, number, number],
      b: [number, number, number]
    ) => {
      disposeGroupChildren(vecGroup);
      const origin = new THREE.Vector3(0, 0, 0);
      const va = new THREE.Vector3(a[0], a[1], a[2]);
      const vb = new THREE.Vector3(b[0], b[1], b[2]);
      const vCross = new THREE.Vector3().crossVectors(va, vb);

      if (va.length() > 0.05) {
        vecGroup.add(
          new THREE.ArrowHelper(va.clone().normalize(), origin, va.length(), 0x22c55e, 0.35, 0.16)
        );
      }
      if (vb.length() > 0.05) {
        vecGroup.add(
          new THREE.ArrowHelper(vb.clone().normalize(), origin, vb.length(), 0x2dd4bf, 0.35, 0.16)
        );
      }
      if (vCross.length() > 0.05) {
        vecGroup.add(
          new THREE.ArrowHelper(
            vCross.clone().normalize(),
            origin,
            Math.min(4.2, vCross.length()),
            0xf59e0b,
            0.38,
            0.18
          )
        );
      }

      // Parallelogram spanned by a and b
      const sum = new THREE.Vector3().addVectors(va, vb);
      const pGeo = new THREE.BufferGeometry();
      const verts = new Float32Array([
        0, 0, 0,
        va.x, va.y, va.z,
        sum.x, sum.y, sum.z,
        0, 0, 0,
        sum.x, sum.y, sum.z,
        vb.x, vb.y, vb.z,
      ]);
      pGeo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
      pGeo.computeVertexNormals();
      vecGroup.add(new THREE.Mesh(pGeo, parallelogramMat));

      requestRender();
    };

    const applyModeCamera = (m: Vector3DMode) => {
      revGroup.visible = m === 'revolution';
      vecGroup.visible = m === 'vectors';
      if (m === 'revolution') {
        camera.position.set(4.8, 3.2, 6.2);
        controls.target.set((boundA + boundB) / 2, 0, 0);
      } else {
        camera.position.set(5.6, 4.4, 6.2);
        controls.target.set(0.5, 0.5, 0.5);
      }
      controls.update();
      requestRender();
    };

    sceneApiRef.current = {
      rebuildRevolution,
      rebuildVectors,
      setMode: applyModeCamera,
      setWireframe: (wf: boolean) => {
        revMat.wireframe = wf;
        if (latheWire) latheWire.visible = !wf;
        requestRender();
      },
      resetView: applyModeCamera,
    };

    rebuildRevolution(initialFormula, boundA, boundB, wireframe);
    rebuildVectors(vecA, vecB);
    applyModeCamera(initialMode);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onControlChange = () => requestRender();
    controls.addEventListener('change', onControlChange);

    const ro = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    ro.observe(container);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(cooldownId);
      ro.disconnect();
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      disposeGroupChildren(revGroup);
      disposeGroupChildren(vecGroup);
      revMat.dispose();
      revWireMat.dispose();
      profileMat.dispose();
      parallelogramMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, [compact]);

  useEffect(() => {
    sceneApiRef.current?.setMode(mode);
  }, [mode]);

  useEffect(() => {
    if (mode === 'revolution') {
      const ok = sceneApiRef.current?.rebuildRevolution(formula, boundA, boundB, wireframe);
      if (ok === false) {
        setFormulaError('Enter a valid function of x with a < b (e.g., 0.5 * x + 0.4).');
      } else {
        setFormulaError(null);
      }
    }
  }, [mode, formula, boundA, boundB, wireframe]);

  useEffect(() => {
    if (mode === 'vectors') {
      sceneApiRef.current?.rebuildVectors(vecA, vecB);
    }
  }, [mode, vecA, vecB]);

  const updateVectorComp = (
    which: 'a' | 'b',
    idx: 0 | 1 | 2,
    val: number
  ) => {
    const safe = Number.isFinite(val) ? Math.max(-5, Math.min(5, val)) : 0;
    if (which === 'a') {
      setVecA((prev) => {
        const next: [number, number, number] = [...prev];
        next[idx] = safe;
        return next;
      });
    } else {
      setVecB((prev) => {
        const next: [number, number, number] = [...prev];
        next[idx] = safe;
        return next;
      });
    }
  };

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden border ${compact ? 'h-[350px]' : 'h-[520px]'}`}
      style={{ borderColor: 'var(--border-subtle)', backgroundColor: '#0E1714' }}
    >
      <div
        ref={mountRef}
        data-testid="surface-3d-canvas"
        className="w-full h-full"
      />

      {/* Top-left TIE formula badge */}
      <div
        className="absolute top-3 left-3 px-3 py-1.5 rounded-xl text-xs font-mono text-emerald-100 border border-white/10 space-y-0.5"
        style={{ backgroundColor: 'rgba(11, 18, 16, 0.9)' }}
      >
        {mode === 'revolution' ? (
          <>
            <div>y = {formula} (revolved about x-axis)</div>
            <div className="text-emerald-300">
              V = π∫[{volumeStats.lo.toFixed(1)}, {volumeStats.hi.toFixed(1)}] y² dx ≈{' '}
              {volumeStats.volume !== null ? `${volumeStats.volume.toFixed(3)} units³` : 'N/A'}
            </div>
          </>
        ) : (
          <>
            <div>
              a·b = {vectorStats.dot.toFixed(2)} | θ = {vectorStats.angleDeg.toFixed(1)}°
            </div>
            <div className="text-amber-300">
              a×b = ({vectorStats.cross.map((n) => n.toFixed(1)).join(', ')}) · |a×b| ={' '}
              {vectorStats.magCross.toFixed(2)}
            </div>
          </>
        )}
      </div>

      {/* Collapsible bottom dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[95%] max-w-[780px] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockOpen((o) => !o)}
          className="px-3 py-1 rounded-t-xl text-[11px] font-medium text-emerald-100 border border-b-0 border-white/10 inline-flex items-center gap-1"
          style={{ backgroundColor: 'rgba(11, 18, 16, 0.92)' }}
        >
          {dockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          {dockOpen ? 'Hide Controls' : 'Show Controls'}
        </button>

        {dockOpen && (
          <div
            className="w-full p-2.5 rounded-2xl border border-white/10 flex flex-col gap-2"
            style={{ backgroundColor: 'rgba(14, 23, 20, 0.95)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMode('revolution')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl border whitespace-nowrap shrink-0 ${
                    mode === 'revolution'
                      ? 'apple-cta'
                      : 'border-white/15 text-emerald-100'
                  }`}
                >
                  Solid of Revolution (1.2d)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('vectors')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl border whitespace-nowrap shrink-0 ${
                    mode === 'vectors'
                      ? 'apple-cta'
                      : 'border-white/15 text-emerald-100'
                  }`}
                >
                  3D Vectors &amp; Cross Product (1.1h)
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                {mode === 'revolution' && (
                  <button
                    type="button"
                    onClick={() => setWireframe((w) => !w)}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-xl border border-white/15 text-emerald-100 hover:bg-emerald-900/40 whitespace-nowrap shrink-0"
                  >
                    {wireframe ? 'Solid Mesh' : 'Wireframe'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => sceneApiRef.current?.resetView(mode)}
                  className="px-2.5 py-1.5 text-xs font-medium rounded-xl border border-white/15 text-emerald-100 hover:bg-emerald-900/40 whitespace-nowrap shrink-0"
                >
                  Reset View
                </button>
              </div>
            </div>

            {mode === 'revolution' ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="flex items-center gap-1.5 flex-1 min-w-[180px] text-xs font-mono text-emerald-200">
                    <span>y =</span>
                    <input
                      type="text"
                      aria-label="Profile curve y(x)"
                      value={formula}
                      onChange={(e) => setFormula(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 text-xs font-mono rounded-xl border border-white/15 bg-[#0B1210] text-emerald-50 focus:outline-none"
                    />
                  </label>
                  <label className="flex items-center gap-1 text-xs font-mono text-emerald-200">
                    <span>a:</span>
                    <input
                      type="number"
                      aria-label="Lower limit a"
                      step={0.5}
                      value={boundA}
                      onChange={(e) => setBoundA(parseFloat(e.target.value) || 0)}
                      className="w-16 px-2 py-1 text-xs rounded-xl border border-white/15 bg-[#0B1210] text-emerald-50"
                    />
                  </label>
                  <label className="flex items-center gap-1 text-xs font-mono text-emerald-200">
                    <span>b:</span>
                    <input
                      type="number"
                      aria-label="Upper limit b"
                      step={0.5}
                      value={boundB}
                      onChange={(e) => setBoundB(parseFloat(e.target.value) || 1)}
                      className="w-16 px-2 py-1 text-xs rounded-xl border border-white/15 bg-[#0B1210] text-emerald-50"
                    />
                  </label>
                </div>
                {formulaError && (
                  <div className="text-[11px] text-amber-300 font-mono">{formulaError}</div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {REVOLUTION_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setFormula(p.formula);
                        setBoundA(p.a);
                        setBoundB(p.b);
                      }}
                      className="px-2.5 py-1 text-[11px] rounded-xl border border-white/10 text-emerald-200 hover:bg-emerald-900/40 whitespace-nowrap shrink-0"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-emerald-100">
                <div className="flex items-center gap-1.5 bg-[#0B1210] px-2.5 py-1.5 rounded-xl border border-white/10">
                  <span className="text-emerald-400 font-semibold">a =</span>
                  {(['i', 'j', 'k'] as const).map((axis, idx) => (
                    <label key={axis} className="flex items-center gap-1">
                      <input
                        type="number"
                        aria-label={`Vector a ${axis}`}
                        step={0.5}
                        min={-5}
                        max={5}
                        value={vecA[idx]}
                        onChange={(e) =>
                          updateVectorComp('a', idx as 0 | 1 | 2, parseFloat(e.target.value))
                        }
                        className="w-12 px-1.5 py-0.5 rounded-lg border border-white/15 bg-[#111b18] text-emerald-50 text-center"
                      />
                      <span className="text-emerald-300/80">{axis}</span>
                    </label>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 bg-[#0B1210] px-2.5 py-1.5 rounded-xl border border-white/10">
                  <span className="text-teal-300 font-semibold">b =</span>
                  {(['i', 'j', 'k'] as const).map((axis, idx) => (
                    <label key={axis} className="flex items-center gap-1">
                      <input
                        type="number"
                        aria-label={`Vector b ${axis}`}
                        step={0.5}
                        min={-5}
                        max={5}
                        value={vecB[idx]}
                        onChange={(e) =>
                          updateVectorComp('b', idx as 0 | 1 | 2, parseFloat(e.target.value))
                        }
                        className="w-12 px-1.5 py-0.5 rounded-lg border border-white/15 bg-[#111b18] text-emerald-50 text-center"
                      />
                      <span className="text-teal-300/80">{axis}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
