import React, { useState, useEffect, useRef } from 'react';
import {
  FlaskConical,
  Zap,
  Eye,
  Compass,
  Atom,
  RotateCcw,
  Play,
  Pause,
  Sliders,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { VIRTUAL_LABS_DATA } from '../data/physicsData';

export const VirtualLabView: React.FC = () => {
  const [activeLabId, setActiveLabId] = useState<'lab_emi' | 'lab_circuits' | 'lab_optics' | 'lab_projectile' | 'lab_photoelectric' | 'lab_pendulum'>('lab_emi');

  // --- 1. EMI Lab States ---
  const [magnetPos, setMagnetPos] = useState(20); // 0 to 100
  const [magnetSpeed, setMagnetSpeed] = useState(5);
  const [coilTurns, setCoilTurns] = useState(500);
  const [isMagnetAutoMoving, setIsMagnetAutoMoving] = useState(false);
  const [inducedVoltage, setInducedVoltage] = useState(0);

  // --- 2. Circuits Lab States ---
  const [voltage, setVoltage] = useState(12); // Volts
  const [resistance, setResistance] = useState(10); // Ohms
  const currentAmp = voltage / (resistance || 1);
  const powerWatt = voltage * currentAmp;

  // --- 3. Optics Lab States ---
  const [focalLength, setFocalLength] = useState(50); // cm
  const [objectDist, setObjectDist] = useState(80); // cm (u = -80)
  const [objectHeight, setObjectHeight] = useState(30); // cm
  const [lensType, setLensType] = useState<'convex' | 'concave'>('convex');

  // Lens formula: 1/v - 1/u = 1/f => 1/v = 1/f + 1/u = 1/f - 1/objectDist
  const effF = lensType === 'convex' ? focalLength : -focalLength;
  const invV = 1 / effF - 1 / objectDist;
  const imageDist = Math.abs(invV) > 0.0001 ? 1 / invV : 9999;
  const magnification = -imageDist / -objectDist;
  const imageHeight = objectHeight * magnification;
  const isReal = imageDist > 0 && lensType === 'convex';

  // --- 4. Projectile Lab States ---
  const [angleDeg, setAngleDeg] = useState(45);
  const [muzzleVelocity, setMuzzleVelocity] = useState(50); // m/s
  const [gravityPreset, setGravityPreset] = useState(9.8); // Earth
  const angleRad = (angleDeg * Math.PI) / 180;
  const projTimeOfFlight = (2 * muzzleVelocity * Math.sin(angleRad)) / gravityPreset;
  const projMaxHeight = (Math.pow(muzzleVelocity * Math.sin(angleRad), 2)) / (2 * gravityPreset);
  const projRange = (Math.pow(muzzleVelocity, 2) * Math.sin(2 * angleRad)) / gravityPreset;

  // --- 5. Photoelectric Lab States ---
  const [wavelengthNm, setWavelengthNm] = useState(350); // nm
  const [lightIntensity, setLightIntensity] = useState(70); // %
  const [targetWorkFunction, setTargetWorkFunction] = useState(2.75); // Sodium eV
  // Photon energy: E (eV) = 1240 / lambda (nm)
  const photonEnergyEv = 1240 / wavelengthNm;
  const maxKineticEnergyEv = Math.max(0, photonEnergyEv - targetWorkFunction);
  const stoppingPotentialV = maxKineticEnergyEv;
  const isEjection = photonEnergyEv >= targetWorkFunction;

  // --- EMI Animation Loop ---
  useEffect(() => {
    let animId: number;
    let direction = 1;
    let currentPos = magnetPos;

    if (isMagnetAutoMoving && activeLabId === 'lab_emi') {
      const step = () => {
        currentPos += direction * (magnetSpeed * 0.4);
        if (currentPos > 85) {
          direction = -1;
        } else if (currentPos < 15) {
          direction = 1;
        }
        setMagnetPos(currentPos);

        // Compute simulated dPhi/dt
        const distToCenter = Math.abs(currentPos - 50);
        const fluxRate = (1 - distToCenter / 50) * direction * magnetSpeed * (coilTurns / 100);
        setInducedVoltage(Number(fluxRate.toFixed(2)));

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isMagnetAutoMoving, magnetSpeed, coilTurns, activeLabId]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-amber-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            <FlaskConical className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Interactive Virtual Physics Laboratory</h1>
            <p className="text-xs text-slate-400">
              Live mathematical simulations with dynamic parameters, measurement instruments, and real-time graphs.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            Active Simulation
          </span>
        </div>
      </div>

      {/* Lab Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {[
          { id: 'lab_emi', label: "⚡ Faraday's EMI Lab", icon: Zap },
          { id: 'lab_circuits', label: "🔌 Ohm's Law & Circuit Lab", icon: Sliders },
          { id: 'lab_optics', label: '🔍 Ray Optics & Lens Tracer', icon: Eye },
          { id: 'lab_projectile', label: '🚀 Projectile Motion Lab', icon: Compass },
          { id: 'lab_photoelectric', label: '☀️ Photoelectric Quantum Lab', icon: Atom },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeLabId === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveLabId(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Simulation Stage & Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Stage Area */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between min-h-[480px]">
          {/* SIMULATION 1: ELECTROMAGNETIC INDUCTION */}
          {activeLabId === 'lab_emi' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-400" />
                    <span>Faraday's Induction & Lenz's Law Simulation</span>
                  </h2>
                  <p className="text-xs text-slate-400">
                    {'Induced EMF e = -N (dΦ/dt) generated by moving magnet relative to coil.'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMagnetAutoMoving(!isMagnetAutoMoving)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                      isMagnetAutoMoving
                        ? 'bg-rose-500 text-white'
                        : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                    }`}
                  >
                    {isMagnetAutoMoving ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isMagnetAutoMoving ? 'Pause Motion' : 'Auto Oscillate'}</span>
                  </button>
                </div>
              </div>

              {/* Interactive Canvas/SVG Visualizer */}
              <div className="relative h-64 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden p-4">
                {/* Magnetic Field Lines Overlay */}
                <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
                  <div className="w-72 h-40 border-2 border-dashed border-indigo-400 rounded-full" />
                  <div className="w-96 h-56 border-2 border-dashed border-indigo-400 rounded-full absolute" />
                </div>

                {/* Left Side: Movable Bar Magnet */}
                <div
                  style={{ left: `${magnetPos}%` }}
                  className="absolute z-20 flex shadow-2xl transition-all duration-75 cursor-ew-resize select-none"
                >
                  <div className="w-16 h-10 bg-gradient-to-r from-rose-600 to-rose-700 text-white font-extrabold text-xs flex items-center justify-center rounded-l-lg border border-rose-500 shadow-md">
                    N
                  </div>
                  <div className="w-16 h-10 bg-gradient-to-r from-blue-700 to-blue-800 text-white font-extrabold text-xs flex items-center justify-center rounded-r-lg border border-blue-500 shadow-md">
                    S
                  </div>
                </div>

                {/* Center: Copper Coil */}
                <div className="absolute right-24 z-10 flex flex-col items-center">
                  <div className="flex gap-1 bg-amber-950/40 p-3 rounded-2xl border-2 border-amber-500/60 shadow-lg shadow-amber-500/10">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-3 h-28 bg-gradient-to-b from-amber-600 via-amber-400 to-amber-700 rounded-full border border-amber-300/60 animate-pulse"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-amber-300 font-bold mt-1">Coil ({coilTurns} Turns)</span>
                </div>

                {/* Galvanometer Instrument */}
                <div className="absolute bottom-3 left-4 bg-slate-900 border border-slate-700 rounded-xl p-2.5 shadow-lg flex items-center gap-3">
                  <div>
                    <p className="text-[9px] uppercase font-bold text-slate-400">Galvanometer Meter</p>
                    <p className="text-sm font-extrabold text-amber-400 font-mono">
                      {inducedVoltage > 0 ? `+${inducedVoltage}` : inducedVoltage} mV
                    </p>
                  </div>
                  {/* Deflection Needle */}
                  <div className="w-12 h-6 bg-slate-950 rounded border border-slate-800 relative flex items-end justify-center overflow-hidden">
                    <div
                      style={{ transform: `rotate(${Math.min(45, Math.max(-45, inducedVoltage * 5))}deg)` }}
                      className="w-0.5 h-5 bg-rose-500 origin-bottom transition-transform duration-75"
                    />
                  </div>
                </div>

                {/* LED Bulb */}
                <div className="absolute top-3 right-4 flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl">
                  <span
                    style={{ opacity: Math.min(1, Math.abs(inducedVoltage) / 5) }}
                    className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-lg shadow-amber-400 transition-opacity duration-75"
                  />
                  <span className="text-[11px] text-slate-300 font-bold">Induced LED</span>
                </div>
              </div>

              {/* Real-Life Physical Principle Card */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300 space-y-1">
                <p className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Real-Life Physics in Action:</span>
                </p>
                <p className="text-slate-400">
                  This exact phenomenon powers <strong>Bicycle bottle dynamos</strong>, <strong>Induction Cooktops</strong>, and <strong>Mega Hydroelectric Turbines</strong>. Notice how flipping the magnet movement direction immediately flips the voltage sign (Lenz's Law)!
                </p>
              </div>
            </div>
          )}

          {/* SIMULATION 2: OHM'S LAW */}
          {activeLabId === 'lab_circuits' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-indigo-400" />
                  <span>Ohm's Law & Circuit Analysis Laboratory</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Observe linear proportionality $V = IR$ and power dissipation $P = I^2R$.
                </p>
              </div>

              {/* Circuit Board Schematic */}
              <div className="relative h-64 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-around p-4">
                {/* DC Battery */}
                <div className="flex flex-col items-center bg-slate-900 border border-slate-700 p-3 rounded-xl shadow">
                  <span className="text-[10px] uppercase font-bold text-indigo-400">DC Voltage Source</span>
                  <span className="text-lg font-bold text-white font-mono">{voltage} V</span>
                </div>

                {/* Connecting Wire Electron Flow */}
                <div className="flex-1 h-1 bg-indigo-500/40 relative mx-4">
                  <div
                    style={{ animationDuration: `${Math.max(0.2, 2 / currentAmp)}s` }}
                    className="w-3 h-3 rounded-full bg-indigo-400 absolute -top-1 animate-pulse"
                  />
                </div>

                {/* Resistor */}
                <div className="flex flex-col items-center bg-slate-900 border border-slate-700 p-3 rounded-xl shadow">
                  <span className="text-[10px] uppercase font-bold text-amber-400">Potentiometer Resistor</span>
                  <span className="text-lg font-bold text-white font-mono">{resistance} Ω</span>
                </div>
              </div>

              {/* Readouts */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Current (I = V/R)</p>
                  <p className="text-lg font-bold text-emerald-400 font-mono">{currentAmp.toFixed(2)} A</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Voltage Drop</p>
                  <p className="text-lg font-bold text-indigo-400 font-mono">{voltage} V</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Power Dissipated</p>
                  <p className="text-lg font-bold text-amber-400 font-mono">{powerWatt.toFixed(1)} W</p>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATION 3: RAY OPTICS */}
          {activeLabId === 'lab_optics' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Eye className="w-5 h-5 text-amber-400" />
                  <span>Ray Optics: Thin Lens Ray Tracer</span>
                </h2>
                <p className="text-xs text-slate-400">
                  {'Thin Lens Equation: 1/v - 1/u = 1/f, Magnification m = v/u = h_i/h_o.'}
                </p>
              </div>

              {/* Optical Bench Stage */}
              <div className="relative h-64 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center p-4 overflow-hidden">
                {/* Principal Axis */}
                <div className="absolute w-full h-0.5 bg-slate-700" />

                {/* Central Lens Marker */}
                <div className="absolute h-48 w-1 bg-indigo-400/80" />
                <span className="absolute top-4 text-[10px] font-bold text-indigo-400">
                  {lensType === 'convex' ? 'Convex Lens (+f)' : 'Concave Lens (-f)'}
                </span>

                {/* Object Arrow (Left) */}
                <div
                  style={{ left: `${Math.max(10, 50 - objectDist * 0.4)}%`, height: `${objectHeight * 1.5}px` }}
                  className="absolute bottom-1/2 w-1.5 bg-emerald-400 flex flex-col items-center"
                >
                  <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-emerald-400 -mt-2" />
                  <span className="text-[9px] text-emerald-300 font-bold -mt-6">Object</span>
                </div>

                {/* Image Arrow (Right or Left) */}
                {Math.abs(imageDist) < 200 && (
                  <div
                    style={{
                      left: `${Math.min(90, Math.max(5, 50 + imageDist * 0.4))}%`,
                      height: `${Math.abs(imageHeight) * 1.5}px`,
                      bottom: isReal ? undefined : '50%',
                      top: isReal ? '50%' : undefined,
                    }}
                    className={`absolute w-1.5 ${isReal ? 'bg-amber-400' : 'bg-purple-400 border-dashed'} flex flex-col items-center`}
                  >
                    <span className="text-[9px] text-amber-300 font-bold -mt-5">
                      {isReal ? 'Real Image' : 'Virtual Image'}
                    </span>
                  </div>
                )}
              </div>

              {/* Optics Metrics */}
              <div className="grid grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400">Object Dist (u)</p>
                  <p className="font-bold text-white font-mono">-{objectDist} cm</p>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400">Image Dist (v)</p>
                  <p className="font-bold text-amber-400 font-mono">
                    {Math.abs(imageDist) > 500 ? '∞ (At Focus)' : `${imageDist.toFixed(1)} cm`}
                  </p>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400">Magnification (m)</p>
                  <p className="font-bold text-emerald-400 font-mono">{magnification.toFixed(2)}x</p>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400">Nature</p>
                  <p className="font-bold text-indigo-300">
                    {isReal ? 'Real & Inverted' : 'Virtual & Erect'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATION 4: PROJECTILE MOTION */}
          {activeLabId === 'lab_projectile' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-emerald-400" />
                  <span>Projectile Motion & Ballistics Simulator</span>
                </h2>
                <p className="text-xs text-slate-400">
                  {'Range R = [u² sin(2θ)]/g, Max Height H = [u² sin²θ]/(2g), Flight Time T = [2u sinθ]/g.'}
                </p>
              </div>

              {/* Trajectory Canvas Visualizer */}
              <div className="relative h-64 bg-slate-950 rounded-2xl border border-slate-800 flex items-end p-4 overflow-hidden">
                {/* Ground */}
                <div className="w-full h-1 bg-slate-700 absolute bottom-4 left-0 right-0" />

                {/* Parabolic Path SVG */}
                <svg className="w-full h-full absolute inset-0 pointer-events-none">
                  <path
                    d={`M 30 220 Q ${Math.min(500, 30 + projRange * 1.5)} ${Math.max(20, 220 - projMaxHeight * 1.8)} ${Math.min(700, 30 + projRange * 3)} 220`}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                </svg>

                {/* Launch Cannon */}
                <div className="absolute bottom-4 left-6 z-10 flex items-center gap-2">
                  <div
                    style={{ transform: `rotate(-${angleDeg}deg)` }}
                    className="w-12 h-4 bg-slate-700 rounded origin-left border border-slate-500"
                  />
                </div>
              </div>

              {/* Projectile Metrics */}
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Total Range (R)</p>
                  <p className="text-lg font-bold text-amber-400 font-mono">{projRange.toFixed(1)} m</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Max Height (H)</p>
                  <p className="text-lg font-bold text-indigo-400 font-mono">{projMaxHeight.toFixed(1)} m</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Flight Time (T)</p>
                  <p className="text-lg font-bold text-emerald-400 font-mono">{projTimeOfFlight.toFixed(2)} s</p>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATION 5: PHOTOELECTRIC EFFECT */}
          {activeLabId === 'lab_photoelectric' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Atom className="w-5 h-5 text-purple-400" />
                  <span>Einstein's Photoelectric Quantum Effect</span>
                </h2>
                <p className="text-xs text-slate-400">
                  {'Einstein Quantum Equation: hf = Φ₀ + K_max = Φ₀ + eV₀.'}
                </p>
              </div>

              {/* Quantum Chamber */}
              <div className="relative h-64 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between p-6">
                {/* Light Source Lamp */}
                <div className="flex flex-col items-center">
                  <div
                    style={{ backgroundColor: wavelengthNm < 400 ? '#a855f7' : wavelengthNm < 550 ? '#10b981' : '#ef4444' }}
                    className="w-12 h-12 rounded-full shadow-2xl flex items-center justify-center font-bold text-slate-950 text-xs"
                  >
                    hν
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold mt-2">Photon Beam</span>
                </div>

                {/* Flying Photoelectrons */}
                <div className="flex-1 flex justify-center items-center">
                  {isEjection ? (
                    <div className="flex gap-4">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-3 h-3 rounded-full bg-cyan-400 shadow-md shadow-cyan-400 animate-ping"
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1.5 rounded-full border border-rose-500/20">
                      Zero Emission (Photon Energy &lt; Work Function Φ₀)
                    </span>
                  )}
                </div>

                {/* Metal Cathode Plate */}
                <div className="bg-slate-800 border border-slate-700 w-16 h-40 rounded-xl flex flex-col items-center justify-center p-2 text-center">
                  <span className="text-[10px] font-bold text-amber-400">Cathode</span>
                  <span className="text-xs font-bold text-white mt-1">Φ₀={targetWorkFunction}eV</span>
                </div>
              </div>

              {/* Quantum Readouts */}
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Photon Energy (E = hc/λ)</p>
                  <p className="text-lg font-bold text-purple-400 font-mono">{photonEnergyEv.toFixed(2)} eV</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Max Kinetic Energy (K_max)</p>
                  <p className="text-lg font-bold text-emerald-400 font-mono">{maxKineticEnergyEv.toFixed(2)} eV</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Stopping Potential (V₀)</p>
                  <p className="text-lg font-bold text-amber-400 font-mono">{stoppingPotentialV.toFixed(2)} V</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Controls Panel (Right Side) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
          <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-amber-400" />
            <span>Interactive Controls & Parameters</span>
          </h3>

          {/* EMI CONTROLS */}
          {activeLabId === 'lab_emi' && (
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Magnet Position</span>
                  <span className="text-amber-400">{magnetPos.toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="85"
                  value={magnetPos}
                  onChange={(e) => setMagnetPos(Number(e.target.value))}
                  disabled={isMagnetAutoMoving}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Motion Speed</span>
                  <span className="text-amber-400">{magnetSpeed}x</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={magnetSpeed}
                  onChange={(e) => setMagnetSpeed(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Coil Turns (N)</span>
                  <span className="text-amber-400">{coilTurns} turns</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="50"
                  value={coilTurns}
                  onChange={(e) => setCoilTurns(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          )}

          {/* CIRCUITS CONTROLS */}
          {activeLabId === 'lab_circuits' && (
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>DC Voltage Source (V)</span>
                  <span className="text-indigo-400">{voltage} V</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="24"
                  value={voltage}
                  onChange={(e) => setVoltage(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Resistance (R)</span>
                  <span className="text-amber-400">{resistance} Ω</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={resistance}
                  onChange={(e) => setResistance(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          )}

          {/* OPTICS CONTROLS */}
          {activeLabId === 'lab_optics' && (
            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Lens Geometry</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setLensType('convex')}
                    className={`py-1.5 rounded-xl font-bold transition ${
                      lensType === 'convex' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    Convex Lens
                  </button>
                  <button
                    onClick={() => setLensType('concave')}
                    className={`py-1.5 rounded-xl font-bold transition ${
                      lensType === 'concave' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    Concave Lens
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Focal Length (f)</span>
                  <span className="text-indigo-400">{focalLength} cm</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={focalLength}
                  onChange={(e) => setFocalLength(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Object Distance (u)</span>
                  <span className="text-emerald-400">{objectDist} cm</span>
                </div>
                <input
                  type="range"
                  min="25"
                  max="150"
                  value={objectDist}
                  onChange={(e) => setObjectDist(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>
          )}

          {/* PROJECTILE CONTROLS */}
          {activeLabId === 'lab_projectile' && (
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Firing Angle (θ)</span>
                  <span className="text-amber-400">{angleDeg}°</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="85"
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Muzzle Velocity (u)</span>
                  <span className="text-emerald-400">{muzzleVelocity} m/s</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={muzzleVelocity}
                  onChange={(e) => setMuzzleVelocity(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Gravity Setting</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { name: 'Earth', g: 9.8 },
                    { name: 'Moon', g: 1.62 },
                    { name: 'Mars', g: 3.71 },
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => setGravityPreset(preset.g)}
                      className={`py-1 rounded-lg text-[11px] font-bold ${
                        gravityPreset === preset.g
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PHOTOELECTRIC CONTROLS */}
          {activeLabId === 'lab_photoelectric' && (
            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-slate-300 mb-1">
                  <span>Incident Wavelength (λ)</span>
                  <span className="text-purple-400">{wavelengthNm} nm</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="700"
                  value={wavelengthNm}
                  onChange={(e) => setWavelengthNm(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Target Metal Cathode</label>
                <select
                  value={targetWorkFunction}
                  onChange={(e) => setTargetWorkFunction(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value={2.14}>Cesium (Cs) — Φ₀ = 2.14 eV</option>
                  <option value={2.3}>Potassium (K) — Φ₀ = 2.30 eV</option>
                  <option value={2.75}>Sodium (Na) — Φ₀ = 2.75 eV</option>
                  <option value={4.3}>Zinc (Zn) — Φ₀ = 4.30 eV</option>
                  <option value={4.7}>Copper (Cu) — Φ₀ = 4.70 eV</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
