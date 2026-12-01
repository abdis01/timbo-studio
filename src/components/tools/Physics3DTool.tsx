import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  applyStudioEnvironment,
  createBrushedMetalTexture,
  createContactShadowTexture,
  createStudioRenderer,
  detectSoftwareWebGL,
  scheduleAfterDraw,
} from '../../utils/threeHelpers';
import { calculatePendulumPeriod } from '../../utils/tiePhysicsLab';
import { Play, Pause, RotateCcw, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

export type Physics3DMode = 'pendulum' | 'orbit';

interface Physics3DToolProps {
  initialMode?: Physics3DMode;
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

interface PendulumRecord {
  lengthM: number;
  periodS: number;
  tSquared: number;
}

const EARTH_RADIUS_KM = 6371;
const GM_EARTH = 3.986e14; // m^3 / s^2

export const Physics3DTool: React.FC<Physics3DToolProps> = ({
  initialMode = 'pendulum',
  compact = false,
  onStateChange,
}) => {
  const [sceneMode, setSceneMode] = useState<Physics3DMode>(initialMode);
  const [running, setRunning] = useState(true);
  const [lengthM, setLengthM] = useState(1.0);
  const [gravityVal, setGravityVal] = useState(9.81);
  const [altitudeKm, setAltitudeKm] = useState(420);
  const [records, setRecords] = useState<PendulumRecord[]>([]);
  const [dockOpen, setDockOpen] = useState(true);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const simRef = useRef({
    sceneMode,
    running,
    lengthM,
    gravityVal,
    altitudeKm,
    resetTrigger: 0,
  });

  simRef.current.sceneMode = sceneMode;
  simRef.current.running = running;
  simRef.current.lengthM = lengthM;
  simRef.current.gravityVal = gravityVal;
  simRef.current.altitudeKm = altitudeKm;

  const pendulumStats = useMemo(() => {
    const T = calculatePendulumPeriod(lengthM, gravityVal);
    return {
      periodS: T,
      tSquared: T * T,
      freqHz: 1 / T,
    };
  }, [lengthM, gravityVal]);

  const orbitStats = useMemo(() => {
    const rMeters = (EARTH_RADIUS_KM + altitudeKm) * 1000;
    const speedMs = Math.sqrt(GM_EARTH / rMeters);
    const escapeMs = Math.sqrt((2 * GM_EARTH) / rMeters);
    const periodMin = (2 * Math.PI * Math.sqrt(Math.pow(rMeters, 3) / GM_EARTH)) / 60;
    return { speedKms: speedMs / 1000, escapeKms: escapeMs / 1000, periodMin };
  }, [altitudeKm]);

  const experimentalG = useMemo(() => {
    if (records.length < 2) return null;
    const n = records.length;
    const sumL = records.reduce((s, r) => s + r.lengthM, 0);
    const sumT2 = records.reduce((s, r) => s + r.tSquared, 0);
    const sumLT2 = records.reduce((s, r) => s + r.lengthM * r.tSquared, 0);
    const sumL2 = records.reduce((s, r) => s + r.lengthM * r.lengthM, 0);
    const denom = n * sumL2 - sumL * sumL;
    if (Math.abs(denom) < 1e-9) return null;
    const slope = (n * sumLT2 - sumL * sumT2) / denom;
    return slope > 0 ? (4 * Math.PI * Math.PI) / slope : null;
  }, [records]);

  useEffect(() => {
    if (sceneMode === 'pendulum') {
      onStateChange?.(
        `Simple Pendulum SHM: L=${lengthM.toFixed(2)}m, g=${gravityVal.toFixed(2)}m/s², T=${pendulumStats.periodS.toFixed(3)}s, T²=${pendulumStats.tSquared.toFixed(3)}s²`
      );
    } else {
      onStateChange?.(
        `Satellite Orbit: h=${altitudeKm}km, v=${orbitStats.speedKms.toFixed(2)}km/s, T=${orbitStats.periodMin.toFixed(1)}min`
      );
    }
  }, [sceneMode, lengthM, gravityVal, altitudeKm, pendulumStats, orbitStats, onStateChange]);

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
    const bgColor = 0x0b1210;
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.FogExp2(bgColor, 0.024);
    const envTex = applyStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 120);
    camera.position.set(0, 3.2, 8.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 2.2, 0);

    const hemi = new THREE.HemisphereLight(0xd1fae5, 0x0f1f19, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.0);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 0.8);
    rimLight.position.set(-6, 5, -7);
    scene.add(rimLight);

    const brushedTex = createBrushedMetalTexture(renderer);
    const shadowTex = createContactShadowTexture();

    const slateMat = new THREE.MeshStandardMaterial({
      color: 0x1a2622,
      roughness: 0.78,
      metalness: 0.12,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4a84f,
      roughness: 0.24,
      metalness: 0.88,
      bumpMap: brushedTex,
      bumpScale: 0.015,
    });
    const bobMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.22,
      metalness: 0.65,
    });
    const earthMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      roughness: 0.55,
      metalness: 0.12,
    });
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.7,
    });

    const floorGeo = new THREE.CircleGeometry(18, 48);
    floorGeo.rotateX(-Math.PI / 2);
    const floor = new THREE.Mesh(
      floorGeo,
      new THREE.MeshStandardMaterial({ color: 0x0f1a16, roughness: 0.85 })
    );
    scene.add(floor);

    const contactShadowGeo = new THREE.PlaneGeometry(3.8, 3.8);
    contactShadowGeo.rotateX(-Math.PI / 2);
    const contactShadow = new THREE.Mesh(
      contactShadowGeo,
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.5,
      })
    );
    contactShadow.position.y = 0.02;
    scene.add(contactShadow);

    // =====================================================
    // MODEL 1: TIE Simple Pendulum Retort Apparatus (SHM)
    // =====================================================
    const pendulumGroup = new THREE.Group();
    scene.add(pendulumGroup);

    const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 1.5), slateMat);
    baseBlock.position.y = 0.11;
    pendulumGroup.add(baseBlock);

    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.1, 16), brassMat);
    standRod.position.set(-0.75, 2.2, -0.2);
    pendulumGroup.add(standRod);

    const clampArm = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.14, 0.16), slateMat);
    clampArm.position.set(-0.28, 4.05, 0.1);
    pendulumGroup.add(clampArm);

    const splitCork = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16), brassMat);
    splitCork.rotation.x = Math.PI / 2;
    splitCork.position.set(0, 4.05, 0.25);
    pendulumGroup.add(splitCork);

    const pivot = new THREE.Group();
    pivot.position.set(0, 4.05, 0.3);
    pendulumGroup.add(pivot);

    // Unit-length cylinder scaled along Y dynamically by L
    const stringMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.0, 12), brassMat);
    pivot.add(stringMesh);

    const bobMesh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), bobMat);
    pivot.add(bobMesh);

    // =====================================================
    // MODEL 2: TIE Form V Satellite Circular Orbit
    // =====================================================
    const orbitGroup = new THREE.Group();
    orbitGroup.visible = false;
    scene.add(orbitGroup);

    const earthMesh = new THREE.Mesh(new THREE.SphereGeometry(1.25, 32, 32), earthMat);
    earthMesh.position.y = 2.2;
    orbitGroup.add(earthMesh);

    const orbitRingGeo = new THREE.TorusGeometry(1, 0.015, 10, 72);
    orbitRingGeo.rotateX(Math.PI / 2);
    const orbitRing = new THREE.Mesh(orbitRingGeo, brassMat);
    orbitRing.position.y = 2.2;
    orbitGroup.add(orbitRing);

    const satPivot = new THREE.Group();
    satPivot.position.y = 2.2;
    orbitGroup.add(satPivot);

    const satBody = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.18), satMat);
    const solarL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.55), bobMat);
    solarL.position.z = 0.36;
    const solarR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.55), bobMat);
    solarR.position.z = -0.36;
    const satGroup = new THREE.Group();
    satGroup.add(satBody, solarL, solarR);
    satPivot.add(satGroup);

    let phase = 0;
    let orbitTheta = 0;
    let lastReset = 0;
    let lastTime = performance.now();
    let frameId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      if (simRef.current.resetTrigger !== lastReset) {
        lastReset = simRef.current.resetTrigger;
        phase = 0;
        orbitTheta = 0;
      }

      const isPendulum = simRef.current.sceneMode === 'pendulum';
      pendulumGroup.visible = isPendulum;
      orbitGroup.visible = !isPendulum;
      floor.visible = isPendulum;
      contactShadow.visible = isPendulum;

      if (isPendulum) {
        const L = simRef.current.lengthM;
        const g = simRef.current.gravityVal;
        const omega = Math.sqrt(g / Math.max(0.2, L));
        if (simRef.current.running) {
          phase += omega * dt;
        }
        // Small-angle SHM: theta = theta_max * cos(omega t)
        const angle = 0.24 * Math.cos(phase);
        const visualLen = 0.9 + L * 1.25;
        stringMesh.scale.y = visualLen;
        stringMesh.position.y = -visualLen / 2;
        bobMesh.position.y = -visualLen;
        pivot.rotation.z = angle;
      } else {
        const altScale = 1.65 + (simRef.current.altitudeKm / 3000) * 1.9;
        orbitRing.scale.set(altScale, 1, altScale);
        satGroup.position.set(altScale, 0, 0);
        const angularSpeed = 1.6 / Math.pow(altScale, 1.5);
        if (simRef.current.running) {
          orbitTheta += angularSpeed * dt;
        }
        satPivot.rotation.y = orbitTheta;
        earthMesh.rotation.y += dt * 0.15;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const ro = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      controls.dispose();
      brushedTex.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, [compact]);

  const recordDataPoint = () => {
    setRecords((prev) => [
      ...prev.slice(-5),
      {
        lengthM: Number(lengthM.toFixed(2)),
        periodS: Number(pendulumStats.periodS.toFixed(3)),
        tSquared: Number(pendulumStats.tSquared.toFixed(3)),
      },
    ]);
  };

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden border ${compact ? 'h-[350px]' : 'h-[520px]'}`}
      style={{ borderColor: 'var(--border-subtle)', backgroundColor: '#0B1210' }}
    >
      <div
        ref={mountRef}
        data-testid="physics-3d-canvas"
        className="w-full h-full"
      />

      {/* Top-left live TIE readout */}
      <div
        className="absolute top-3 left-3 px-3 py-1.5 rounded-xl text-xs font-mono text-emerald-100 border border-white/10 space-y-0.5"
        style={{ backgroundColor: 'rgba(11, 18, 16, 0.9)' }}
      >
        {sceneMode === 'pendulum' ? (
          <>
            <div>T = 2π√(L/g) = {pendulumStats.periodS.toFixed(3)} s</div>
            <div className="text-emerald-300">
              T² = {pendulumStats.tSquared.toFixed(3)} s² · f = {pendulumStats.freqHz.toFixed(2)} Hz
            </div>
          </>
        ) : (
          <>
            <div>Circular Orbit (h = {altitudeKm} km)</div>
            <div className="text-emerald-300">
              v = {orbitStats.speedKms.toFixed(2)} km/s · T = {orbitStats.periodMin.toFixed(1)} min · vₑ ={' '}
              {orbitStats.escapeKms.toFixed(2)} km/s
            </div>
          </>
        )}
      </div>

      {/* Top-right NECTA T² vs L Practical Log (when points recorded in Pendulum mode) */}
      {sceneMode === 'pendulum' && records.length > 0 && !compact && (
        <div
          className="absolute top-3 right-3 px-3 py-2 rounded-xl text-[11px] font-mono text-emerald-100 border border-white/10 max-w-[230px]"
          style={{ backgroundColor: 'rgba(11, 18, 16, 0.92)' }}
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-emerald-300 font-semibold">NECTA (L, T²) Table</span>
            <button
              type="button"
              aria-label="Clear pendulum table"
              onClick={() => setRecords([])}
              className="text-emerald-300 hover:text-white"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-0.5">
            {records.map((r, i) => (
              <div key={i} className="flex justify-between gap-3">
                <span>L={r.lengthM.toFixed(2)}m</span>
                <span>T²={r.tSquared.toFixed(3)}s²</span>
              </div>
            ))}
          </div>
          {experimentalG !== null && (
            <div className="mt-1 pt-1 border-t border-white/10 text-amber-300">
              Slope g = {experimentalG.toFixed(2)} m/s²
            </div>
          )}
        </div>
      )}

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
            className="w-full p-2.5 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-2.5"
            style={{ backgroundColor: 'rgba(14, 23, 20, 0.95)' }}
          >
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSceneMode('pendulum')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl border whitespace-nowrap shrink-0 ${
                  sceneMode === 'pendulum'
                    ? 'apple-cta'
                    : 'border-white/15 text-emerald-100'
                }`}
              >
                Simple Pendulum SHM
              </button>
              <button
                type="button"
                onClick={() => setSceneMode('orbit')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl border whitespace-nowrap shrink-0 ${
                  sceneMode === 'orbit'
                    ? 'apple-cta'
                    : 'border-white/15 text-emerald-100'
                }`}
              >
                Satellite Orbit
              </button>
            </div>

            {sceneMode === 'pendulum' ? (
              <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-100">
                <label className="flex items-center gap-1.5">
                  <span className="text-emerald-300 font-mono">L: {lengthM.toFixed(2)}m</span>
                  <input
                    type="range"
                    aria-label="Pendulum string length L"
                    min={0.4}
                    max={2.0}
                    step={0.05}
                    value={lengthM}
                    onChange={(e) => setLengthM(parseFloat(e.target.value))}
                    className="w-20"
                  />
                </label>

                <label className="flex items-center gap-1.5">
                  <span className="text-emerald-300 font-mono">g: {gravityVal.toFixed(2)}</span>
                  <input
                    type="range"
                    aria-label="Gravity constant"
                    min={1.6}
                    max={15.0}
                    step={0.05}
                    value={gravityVal}
                    onChange={(e) => setGravityVal(parseFloat(e.target.value))}
                    className="w-20"
                  />
                </label>

                <button
                  type="button"
                  onClick={recordDataPoint}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-xl border border-emerald-500/40 text-emerald-200 hover:bg-emerald-900/40 whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Record (L, T²)
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-xs text-emerald-100">
                <label className="flex items-center gap-2">
                  <span className="text-emerald-300 font-mono">Altitude h: {altitudeKm} km</span>
                  <input
                    type="range"
                    aria-label="Orbital altitude km"
                    min={200}
                    max={3000}
                    step={20}
                    value={altitudeKm}
                    onChange={(e) => setAltitudeKm(parseInt(e.target.value, 10))}
                    className="w-28"
                  />
                </label>
              </div>
            )}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-xl border border-white/15 text-emerald-100 hover:bg-emerald-900/40 whitespace-nowrap shrink-0"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? 'Pause' : 'Run'}
              </button>
              <button
                type="button"
                onClick={() => {
                  simRef.current.resetTrigger += 1;
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-xl border border-white/15 text-emerald-100 hover:bg-emerald-900/40 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
