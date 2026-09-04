import React, { useState } from 'react';
import {
  Zap,
  Eye,
  Activity,
  Compass,
  Orbit,
  Waves,
  Cpu,
  Flame,
  RotateCw,
  SunMedium,
  Radio,
  SlidersHorizontal,
  Info,
} from 'lucide-react';
import { TeachingLevel } from '../types';

export type PhysicsDiagramType =
  | 'emi'
  | 'projectile'
  | 'optics'
  | 'optics_lens'
  | 'refraction_slab'
  | 'inclined_plane'
  | 'satellite'
  | 'standing_waves'
  | 'rc_circuit'
  | 'carnot_engine'
  | 'circular_motion'
  | 'electrostatics'
  | 'circuit'
  | 'newton'
  | 'transformer'
  | 'photoelectric';

interface PhysicsVisualCardProps {
  type?: PhysicsDiagramType;
  title?: string;
  topic?: string;
  level?: TeachingLevel;
  className?: string;
  caption?: string;
}

export const PhysicsVisualCard: React.FC<PhysicsVisualCardProps> = ({
  type = 'emi',
  title,
  topic,
  level = 2,
  className = '',
  caption,
}) => {
  const [showFormulaDetails, setShowFormulaDetails] = useState(false);

  // Normalize type
  const normalizedType = type === 'optics' ? 'optics_lens' : type;

  // Level badge description
  const levelBadge = () => {
    switch (level) {
      case 1:
        return { label: 'Level 1: Intuitive Visual', color: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10' };
      case 2:
        return { label: 'Level 2: Educational Diagram', color: 'border-amber-500/30 text-amber-300 bg-amber-500/10' };
      case 3:
        return { label: 'Level 3: Academic Vector Model', color: 'border-indigo-500/30 text-indigo-300 bg-indigo-500/10' };
      case 4:
        return { label: 'Level 4: Exam & Vector Breakdown', color: 'border-purple-500/30 text-purple-300 bg-purple-500/10' };
      case 5:
        return { label: 'Level 5: Scientific System Model', color: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10' };
      default:
        return { label: `Level ${level} Visual`, color: 'border-amber-500/30 text-amber-300 bg-amber-500/10' };
    }
  };

  const badge = levelBadge();

  // Render SVG diagram based on topic
  const renderDiagram = () => {
    switch (normalizedType) {
      // 1. Electromagnetic Induction: Magnet + Coil + Changing Flux
      case 'emi':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-amber-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Zap className="w-4 h-4 text-amber-400" />
                {title || "Faraday & Lenz's Law: Moving Magnet & Induced Current"}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 250" className="w-full h-auto max-h-56">
              <defs>
                <linearGradient id="emiMagN" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#dc2626" />
                </linearGradient>
                <linearGradient id="emiMagS" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
                <linearGradient id="emiCoilGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="50%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
                <marker id="emiArrB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f59e0b" />
                </marker>
                <marker id="emiArrV" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#10b981" />
                </marker>
              </defs>

              <pattern id="gridEmi" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#334155" strokeWidth="0.5" opacity="0.3" />
              </pattern>
              <rect width="650" height="250" fill="url(#gridEmi)" />

              {/* Flux lines */}
              <g opacity="0.7">
                <path d="M 170,110 C 240,60 360,60 450,105" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#emiArrB)" />
                <path d="M 170,120 L 450,120" fill="none" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#emiArrB)" />
                <path d="M 170,130 C 240,180 360,180 450,135" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#emiArrB)" />
                <text x="280" y="55" fill="#f59e0b" fontSize="11" fontWeight="bold">Changing Magnetic Flux Φ(t) ➜</text>
              </g>

              {/* Bar Magnet */}
              <g transform="translate(60, 85)">
                <rect x="0" y="0" width="55" height="50" rx="4" fill="url(#emiMagN)" />
                <text x="27" y="32" fill="#ffffff" fontSize="18" fontWeight="bold" textAnchor="middle">N</text>
                <rect x="55" y="0" width="55" height="50" rx="4" fill="url(#emiMagS)" />
                <text x="82" y="32" fill="#ffffff" fontSize="18" fontWeight="bold" textAnchor="middle">S</text>
                <rect x="0" y="0" width="110" height="50" rx="4" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
                <line x1="120" y1="25" x2="165" y2="25" stroke="#10b981" strokeWidth="3" markerEnd="url(#emiArrV)" />
                <text x="142" y="15" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle">Velocity ⃗v ➜</text>
                <text x="55" y="65" fill="#94a3b8" fontSize="9" textAnchor="middle">Bar Magnet</text>
              </g>

              {/* Solenoid */}
              <g transform="translate(390, 60)">
                <rect x="0" y="20" width="150" height="60" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" opacity="0.6" />
                {[15, 38, 61, 84, 107, 130].map((cx, i) => (
                  <g key={i}>
                    <ellipse cx={cx} cy="50" rx="10" ry="34" fill="none" stroke="url(#emiCoilGrad)" strokeWidth="4" />
                    <path d={`M ${cx - 5},18 Q ${cx + 10},50 ${cx - 5},82`} fill="none" stroke="#fde68a" strokeWidth="1.5" opacity="0.8" />
                  </g>
                ))}

                {/* Lenz Opposing Pole (Level 2+) */}
                {level >= 2 && (
                  <g>
                    <rect x="-25" y="30" width="22" height="40" rx="4" fill="#ef4444" opacity="0.9" />
                    <text x="-14" y="55" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">N</text>
                    <text x="-14" y="82" fill="#f87171" fontSize="8" fontWeight="bold" textAnchor="middle">Lenz Repels</text>
                  </g>
                )}

                {/* Circuit and Meter */}
                <path d="M 15,84 L 15,130 L 75,130" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <path d="M 130,84 L 130,130 L 95,130" fill="none" stroke="#f59e0b" strokeWidth="2.5" />

                <g transform="translate(85, 130)">
                  <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                  <text x="0" y="-10" fill="#94a3b8" fontSize="8" textAnchor="middle">GALVANO</text>
                  <text x="0" y="14" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">G</text>
                  <line x1="0" y1="12" x2="11" y2="-10" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="0" cy="12" r="2.5" fill="#ef4444" />
                  <path d="M -12,-8 L -9,-5 M 0,-14 L 0,-10 M 12,-8 L 9,-5" stroke="#94a3b8" strokeWidth="1" />
                </g>

                <text x="75" y="5" fill="#e2e8f0" fontSize="11" fontWeight="bold" textAnchor="middle">Copper Solenoid (N Turns)</text>
              </g>

              {/* Formula Bar (Level 2+) */}
              {level >= 2 && (
                <g transform="translate(20, 205)">
                  <rect x="0" y="0" width="610" height="32" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x="20" y="20" fill="#f59e0b" fontSize="11" fontWeight="bold">Governing Law:</text>
                  <text x="130" y="20" fill="#f8fafc" fontSize="12" fontFamily="monospace">
                    {level <= 2 ? 'ℰ = -N (ΔΦ / Δt)' : 'ℰ = -N (dΦ / dt) = -N · d(B · A · cos θ) / dt'}
                  </text>
                  <text x="500" y="20" fill="#10b981" fontSize="10" fontWeight="bold">Induced EMF [V]</text>
                </g>
              )}
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-amber-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  "As the North pole of the magnet moves toward the coil, magnetic flux increases (dΦ/dt > 0). By Lenz's law, the coil induces a counter-current that creates a repulsive North pole at its front face, opposing the magnet's motion."}
              </span>
            </div>
          </div>
        );

      // 2. Projectile Motion: Parabola + Velocity Components
      case 'projectile':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-indigo-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-indigo-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Compass className="w-4 h-4 text-indigo-400" />
                {title || '2D Kinematics: Projectile Trajectory & Velocity Decomposition'}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 250" className="w-full h-auto max-h-56">
              <defs>
                <marker id="projArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#818cf8" />
                </marker>
                <marker id="compArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
                </marker>
                <marker id="gravArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#ef4444" />
                </marker>
              </defs>

              <line x1="40" y1="200" x2="610" y2="200" stroke="#475569" strokeWidth="2" />
              <line x1="50" y1="20" x2="50" y2="200" stroke="#475569" strokeWidth="2" />
              <text x="615" y="204" fill="#94a3b8" fontSize="10">X (Range)</text>
              <text x="50" y="15" fill="#94a3b8" fontSize="10" textAnchor="middle">Y (Height)</text>

              {/* Parabolic Trajectory Curve */}
              <path d="M 50,200 Q 325,10 600,200" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray="6 3" />

              {/* Launch Point & Initial Velocity Vector */}
              <circle cx="50" cy="200" r="5" fill="#f59e0b" />
              <line x1="50" y1="200" x2="135" y2="120" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#projArr)" />
              <text x="145" y="115" fill="#f59e0b" fontSize="11" fontWeight="bold">Initial Velocity ⃗u</text>

              {/* Components */}
              <line x1="50" y1="200" x2="135" y2="200" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#compArr)" />
              <text x="95" y="218" fill="#38bdf8" fontSize="10" fontWeight="bold">ux = u cos θ</text>
              <line x1="50" y1="200" x2="50" y2="120" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#compArr)" />
              <text x="15" y="160" fill="#38bdf8" fontSize="10" fontWeight="bold">uy = u sin θ</text>

              <path d="M 80,200 A 30 30 0 0 0 72,178" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="88" y="190" fill="#f59e0b" fontSize="10" fontWeight="bold">θ</text>

              {/* Peak Point */}
              <circle cx="325" cy="105" r="5" fill="#ec4899" />
              <line x1="325" y1="105" x2="385" y2="105" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#compArr)" />
              <text x="390" y="100" fill="#38bdf8" fontSize="10" fontWeight="bold">vx = u cos θ (vy = 0)</text>
              <line x1="325" y1="105" x2="325" y2="200" stroke="#ec4899" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="330" y="155" fill="#ec4899" fontSize="10" fontWeight="bold">H_max = (u² sin²θ)/2g</text>

              {/* Downward Gravity */}
              <line x1="470" y1="70" x2="470" y2="110" stroke="#ef4444" strokeWidth="2" markerEnd="url(#gravArr)" />
              <text x="480" y="95" fill="#ef4444" fontSize="10" fontWeight="bold">g (downward)</text>

              {/* Range Bracket */}
              <line x1="50" y1="230" x2="600" y2="230" stroke="#a855f7" strokeWidth="1.5" />
              <line x1="50" y1="225" x2="50" y2="235" stroke="#a855f7" strokeWidth="1.5" />
              <line x1="600" y1="225" x2="600" y2="235" stroke="#a855f7" strokeWidth="1.5" />
              <text x="325" y="244" fill="#c084fc" fontSize="10" fontWeight="bold" textAnchor="middle">
                Total Range R = (u² sin 2θ) / g
              </text>
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-indigo-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'Horizontal velocity (ux = u cos θ) remains strictly constant throughout the flight because there is zero horizontal force (ax = 0). Downward gravity acts solely along the vertical axis (ay = -g).'}
              </span>
            </div>
          </div>
        );

      // 3. Refraction Through a Glass Slab
      case 'refraction_slab':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-sky-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-sky-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Eye className="w-4 h-4 text-sky-400" />
                {title || "Optics: Refraction Through Glass Slab & Lateral Displacement"}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 250" className="w-full h-auto max-h-56">
              <defs>
                <marker id="raySlab" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
                </marker>
              </defs>

              {/* Air Top */}
              <text x="50" y="40" fill="#94a3b8" fontSize="11" fontWeight="bold">Rarer Medium: Air (n₁ = 1.0)</text>

              {/* Glass Slab Body */}
              <rect x="120" y="60" width="420" height="110" rx="4" fill="#0284c7" fillOpacity="0.15" stroke="#38bdf8" strokeWidth="2" />
              <text x="140" y="115" fill="#38bdf8" fontSize="12" fontWeight="bold">Denser Medium: Glass Slab (n₂ &gt; 1)</text>
              <text x="140" y="135" fill="#94a3b8" fontSize="10">Thickness = t</text>

              {/* Air Bottom */}
              <text x="50" y="215" fill="#94a3b8" fontSize="11" fontWeight="bold">Emergent Medium: Air (n₁ = 1.0)</text>

              {/* Normal at Incident Point (240, 60) */}
              <line x1="240" y1="20" x2="240" y2="105" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
              <text x="245" y="35" fill="#94a3b8" fontSize="9">Normal N₁</text>

              {/* Incident Ray: (150, 10) -> (240, 60) */}
              <line x1="150" y1="10" x2="240" y2="60" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#raySlab)" />
              <text x="175" y="28" fill="#f59e0b" fontSize="10" fontWeight="bold">Incident Ray</text>
              {/* Angle of incidence i */}
              <path d="M 240,40 A 20 20 0 0 0 226,52" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="228" y="44" fill="#f59e0b" fontSize="10" fontWeight="bold">i</text>

              {/* Refracted Ray (Bends TOWARDS normal): (240, 60) -> (310, 170) */}
              <line x1="240" y1="60" x2="310" y2="170" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#raySlab)" />
              <text x="285" y="120" fill="#38bdf8" fontSize="10" fontWeight="bold">Refracted Ray</text>
              {/* Angle of refraction r */}
              <path d="M 240,80 A 20 20 0 0 0 252,90" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="248" y="85" fill="#38bdf8" fontSize="10" fontWeight="bold">r</text>

              {/* Normal at Emergent Point (310, 170) */}
              <line x1="310" y1="125" x2="310" y2="210" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
              <text x="315" y="155" fill="#94a3b8" fontSize="9">Normal N₂</text>

              {/* Emergent Ray (Bends AWAY from normal): (310, 170) -> (400, 220) */}
              <line x1="310" y1="170" x2="410" y2="225" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#raySlab)" />
              <text x="360" y="210" fill="#10b981" fontSize="10" fontWeight="bold">Emergent Ray</text>
              {/* Angle of emergence e = i */}
              <path d="M 310,190 A 20 20 0 0 0 326,199" fill="none" stroke="#10b981" strokeWidth="1.5" />
              <text x="328" y="195" fill="#10b981" fontSize="10" fontWeight="bold">e = i</text>

              {/* Original Undeviated Incident Ray Path (Dashed) */}
              <line x1="240" y1="60" x2="480" y2="193" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />

              {/* Lateral Shift Bracket */}
              <line x1="410" y1="225" x2="435" y2="168" stroke="#ec4899" strokeWidth="2" strokeDasharray="2 2" />
              <text x="445" y="195" fill="#ec4899" fontSize="10" fontWeight="bold">Lateral Shift d</text>
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-sky-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'The emergent ray is strictly parallel to the original incident ray (angle e = angle i) because the two refracting faces of the slab are parallel. However, the beam is sideways shifted by lateral displacement d = t·sin(i - r) / cos(r).'}
              </span>
            </div>
          </div>
        );

      // 4. Convex Lens Ray Diagram
      case 'optics_lens':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-emerald-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Eye className="w-4 h-4 text-emerald-400" />
                {title || 'Ray Optics: Convex Lens Image Formation'}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 230" className="w-full h-auto max-h-56">
              <defs>
                <marker id="optRayM" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#34d399" />
                </marker>
                <marker id="optRayM2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#fbbf24" />
                </marker>
              </defs>

              <line x1="30" y1="115" x2="620" y2="115" stroke="#475569" strokeWidth="2" />
              <text x="625" y="118" fill="#94a3b8" fontSize="10">Principal Axis</text>

              {/* Convex Lens */}
              <g transform="translate(325, 115)">
                <path d="M 0,-85 Q 25,0 0,85 Q -25,0 0,-85" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2" />
                <line x1="0" y1="-85" x2="0" y2="85" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="0" cy="0" r="3" fill="#ffffff" />
                <text x="-6" y="15" fill="#94a3b8" fontSize="10" fontWeight="bold">O</text>
              </g>

              {/* Focus points */}
              <circle cx="225" cy="115" r="3" fill="#f59e0b" />
              <text x="225" y="132" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">F1</text>
              <circle cx="125" cy="115" r="3" fill="#f59e0b" />
              <text x="125" y="132" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">2F1</text>
              <circle cx="425" cy="115" r="3" fill="#f59e0b" />
              <text x="425" y="132" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">F2</text>
              <circle cx="525" cy="115" r="3" fill="#f59e0b" />
              <text x="525" y="132" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">2F2</text>

              {/* Object beyond 2F1 */}
              <g transform="translate(80, 115)">
                <line x1="0" y1="0" x2="0" y2="-50" stroke="#f43f5e" strokeWidth="3.5" />
                <polygon points="-4,-45 0,-52 4,-45" fill="#f43f5e" />
                <text x="0" y="-58" fill="#f43f5e" fontSize="10" fontWeight="bold" textAnchor="middle">Object (h)</text>
              </g>

              {/* Ray 1: Parallel to axis, refracts through F2 */}
              <line x1="80" y1="65" x2="325" y2="65" stroke="#34d399" strokeWidth="2" markerEnd="url(#optRayM)" />
              <line x1="325" y1="65" x2="525" y2="148" stroke="#34d399" strokeWidth="2" markerEnd="url(#optRayM)" />

              {/* Ray 2: Optical center straight */}
              <line x1="80" y1="65" x2="525" y2="148" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#optRayM2)" />

              {/* Inverted real image */}
              <g transform="translate(475, 115)">
                <line x1="0" y1="0" x2="0" y2="33" stroke="#10b981" strokeWidth="3" />
                <polygon points="-4,28 0,35 4,28" fill="#10b981" />
                <text x="0" y="48" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle">Real Image (h')</text>
              </g>

              {level >= 2 && (
                <g transform="translate(40, 195)">
                  <rect x="0" y="0" width="570" height="28" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x="15" y="18" fill="#34d399" fontSize="11" fontWeight="bold">Lens Formula:</text>
                  <text x="120" y="18" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                    1/f = 1/v - 1/u | Magnification m = v/u = h'/h
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-emerald-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'When an object is placed beyond 2F1, a convex lens refracts light to form a real, inverted, diminished image between F2 and 2F2. This is the exact principle behind camera lenses and human eyes.'}
              </span>
            </div>
          </div>
        );

      // 5. Inclined Plane: Free Body Diagram
      case 'inclined_plane':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-rose-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Activity className="w-4 h-4 text-rose-400" />
                {title || 'Mechanics: Block on Inclined Plane & Free Body Forces'}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 250" className="w-full h-auto max-h-56">
              <defs>
                <marker id="incArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f43f5e" />
                </marker>
                <marker id="normInc" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
                </marker>
                <marker id="fricInc" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Ground and Incline (Angle ~30 deg) */}
              <polygon points="50,210 550,210 550,70" fill="#1e293b" stroke="#475569" strokeWidth="2" opacity="0.6" />
              {/* Incline surface */}
              <line x1="50" y1="210" x2="550" y2="70" stroke="#f43f5e" strokeWidth="3" />
              {/* Incline Angle Theta */}
              <path d="M 120,210 A 70 70 0 0 0 105,195" fill="none" stroke="#f59e0b" strokeWidth="2" />
              <text x="130" y="200" fill="#f59e0b" fontSize="12" fontWeight="bold">θ</text>

              {/* Block on the incline at center: around (330, 130) rotated -15.6 degrees */}
              <g transform="translate(330, 131) rotate(-15.6)">
                {/* Block */}
                <rect x="-35" y="-40" width="70" height="40" rx="4" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
                <text x="0" y="-18" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Mass m</text>

                {/* Normal force N (Perpendicular to plane, upward) */}
                <line x1="0" y1="-40" x2="0" y2="-95" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#normInc)" />
                <text x="8" y="-75" fill="#38bdf8" fontSize="11" fontWeight="bold">Normal N = mg cos θ</text>

                {/* Component perpendicular to incline: mg cos theta */}
                <line x1="0" y1="0" x2="0" y2="55" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3 3" markerEnd="url(#normInc)" />
                <text x="8" y="45" fill="#38bdf8" fontSize="10">mg cos θ</text>

                {/* Downward parallel component: mg sin theta */}
                <line x1="-35" y1="-20" x2="-95" y2="-20" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#incArr)" />
                <text x="-140" y="-24" fill="#f43f5e" fontSize="11" fontWeight="bold">mg sin θ ↙</text>

                {/* Opposing Friction force f */}
                <line x1="35" y1="-20" x2="95" y2="-20" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#fricInc)" />
                <text x="102" y="-15" fill="#f59e0b" fontSize="11" fontWeight="bold">Friction fk = μk N ↗</text>
              </g>

              {/* True Downward Gravity W = mg */}
              <g transform="translate(330, 131)">
                <line x1="0" y1="0" x2="0" y2="85" stroke="#ec4899" strokeWidth="3" markerEnd="url(#incArr)" />
                <text x="10" y="70" fill="#ec4899" fontSize="12" fontWeight="bold">Weight W = mg ↓</text>
              </g>

              {level >= 2 && (
                <g transform="translate(50, 218)">
                  <rect x="0" y="0" width="550" height="26" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x="15" y="17" fill="#f43f5e" fontSize="11" fontWeight="bold">Net Acceleration:</text>
                  <text x="140" y="17" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                    a = g (sin θ - μ cos θ) | If θ &gt; angle of repose, block accelerates down
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-rose-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'Resolving gravity into two perpendicular components makes incline problems straightforward: mg·cos(θ) balances the normal reaction (N), while mg·sin(θ) acts down the slope opposed by friction (f = μN).'}
              </span>
            </div>
          </div>
        );

      // 6. Satellite Motion & Gravitation
      case 'satellite':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-cyan-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-cyan-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Orbit className="w-4 h-4 text-cyan-400" />
                {title || 'Orbital Mechanics: Satellite Orbit & Centripetal Gravity'}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 250" className="w-full h-auto max-h-56">
              <defs>
                <radialGradient id="earthGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="40%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0f172a" />
                </radialGradient>
                <marker id="satV" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#10b981" />
                </marker>
                <marker id="satFg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f43f5e" />
                </marker>
              </defs>

              {/* Elliptical/Circular Orbit path */}
              <ellipse cx="280" cy="125" rx="200" ry="90" fill="none" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />

              {/* Central Planet Earth */}
              <circle cx="280" cy="125" r="45" fill="url(#earthGrad)" stroke="#38bdf8" strokeWidth="2" />
              <text x="280" y="125" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Earth</text>
              <text x="280" y="140" fill="#93c5fd" fontSize="9" textAnchor="middle">Mass M, Radius R</text>

              {/* Satellite Position at (480, 125) */}
              <g transform="translate(480, 125)">
                {/* Satellite Solar Panels */}
                <rect x="-18" y="-5" width="36" height="10" rx="2" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
                <rect x="-6" y="-7" width="12" height="14" rx="2" fill="#e2e8f0" />
                <circle cx="0" cy="0" r="2" fill="#f59e0b" />

                {/* Tangential Velocity Vector (Upward in orbit) */}
                <line x1="0" y1="-7" x2="0" y2="-65" stroke="#10b981" strokeWidth="3" markerEnd="url(#satV)" />
                <text x="10" y="-45" fill="#10b981" fontSize="11" fontWeight="bold">Orbital Velocity ⃗v = √(GM/r)</text>

                {/* Inward Gravitational Force Vector (Towards Earth Center) */}
                <line x1="-6" y1="0" x2="-80" y2="0" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#satFg)" />
                <text x="-85" y="-12" fill="#f43f5e" fontSize="11" fontWeight="bold" textAnchor="middle">
                  Gravity Fg = GMm/r²
                </text>

                <text x="0" y="25" fill="#94a3b8" fontSize="10" textAnchor="middle">Satellite (mass m)</text>
              </g>

              {/* Orbital Radius indicator */}
              <line x1="280" y1="125" x2="480" y2="125" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" />
              <text x="380" y="140" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">Orbital Radius r = R + h</text>

              {level >= 2 && (
                <g transform="translate(40, 205)">
                  <rect x="0" y="0" width="570" height="28" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x="15" y="18" fill="#38bdf8" fontSize="11" fontWeight="bold">Orbital Condition:</text>
                  <text x="140" y="18" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                    Fg = Fc  ⟹  GMm/r² = m v²/r  ⟹  v = √(GM/r) | Period T = 2π√(r³/GM)
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-cyan-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'A satellite stays in orbit because it is in perpetual free-fall toward Earth! Its high forward orbital velocity ensures the curvature of the Earth drops away beneath it at the exact rate it falls.'}
              </span>
            </div>
          </div>
        );

      // 7. Standing Waves: Nodes & Antinodes
      case 'standing_waves':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-violet-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-violet-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Waves className="w-4 h-4 text-violet-400" />
                {title || 'Wave Mechanics: Standing Wave Harmonics, Nodes & Antinodes'}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 250" className="w-full h-auto max-h-56">
              {/* Rigid Boundary Supports */}
              <line x1="60" y1="50" x2="60" y2="190" stroke="#475569" strokeWidth="5" />
              <line x1="580" y1="50" x2="580" y2="190" stroke="#475569" strokeWidth="5" />
              <text x="40" y="125" fill="#94a3b8" fontSize="10" textAnchor="middle" transform="rotate(-90 40 125)">
                Fixed End
              </text>
              <text x="600" y="125" fill="#94a3b8" fontSize="10" textAnchor="middle" transform="rotate(90 600 125)">
                Fixed End
              </text>

              {/* Equilibrium Line */}
              <line x1="60" y1="120" x2="580" y2="120" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Wave Loop 1: (60 to 233) */}
              <path d="M 60,120 Q 146,40 233,120 Q 320,200 406,120 Q 493,40 580,120" fill="none" stroke="#8b5cf6" strokeWidth="3" />
              <path d="M 60,120 Q 146,200 233,120 Q 320,40 406,120 Q 493,200 580,120" fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />

              {/* Nodes (Displacement = 0) */}
              {[60, 233, 406, 580].map((nx, i) => (
                <g key={i}>
                  <circle cx={nx} cy="120" r="5" fill="#ef4444" />
                  <text x={nx} y="142" fill="#f87171" fontSize="10" fontWeight="bold" textAnchor="middle">
                    Node (N)
                  </text>
                  <text x={nx} y="155" fill="#94a3b8" fontSize="8" textAnchor="middle">
                    y = 0
                  </text>
                </g>
              ))}

              {/* Antinodes (Maximum Amplitude) */}
              {[146, 320, 493].map((ax, i) => (
                <g key={i}>
                  <circle cx={ax} cy={i % 2 === 0 ? 80 : 160} r="4" fill="#10b981" />
                  <text x={ax} y={i % 2 === 0 ? 65 : 185} fill="#34d399" fontSize="10" fontWeight="bold" textAnchor="middle">
                    Antinode (A)
                  </text>
                </g>
              ))}

              {/* Wavelength Indicator */}
              <line x1="60" y1="210" x2="406" y2="210" stroke="#f59e0b" strokeWidth="1.5" />
              <line x1="60" y1="205" x2="60" y2="215" stroke="#f59e0b" strokeWidth="1.5" />
              <line x1="406" y1="205" x2="406" y2="215" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="233" y="225" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">
                One Full Wavelength λ = 2L/3 (3rd Harmonic / 2nd Overtone)
              </text>
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-violet-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'Standing waves are created by the superposition of two identical waves traveling in opposite directions. Points of complete destructive interference are Nodes (zero motion), while constructive interference creates Antinodes (maximum oscillation).'}
              </span>
            </div>
          </div>
        );

      // 8. RC Circuit Charging & Exponential Curve
      case 'rc_circuit':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-emerald-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Cpu className="w-4 h-4 text-emerald-400" />
                {title || 'Current Electricity: RC Charging Circuit & Time Constant (τ = RC)'}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 250" className="w-full h-auto max-h-56">
              {/* Left Side: Circuit Schematic */}
              <g transform="translate(30, 20)">
                <rect x="0" y="0" width="260" height="170" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
                {/* Wires */}
                <path d="M 40,85 L 40,40 L 130,40" fill="none" stroke="#10b981" strokeWidth="2.5" />
                <path d="M 170,40 L 220,40 L 220,85" fill="none" stroke="#10b981" strokeWidth="2.5" />
                <path d="M 220,115 L 220,140 L 40,140 L 40,95" fill="none" stroke="#10b981" strokeWidth="2.5" />

                {/* Resistor R */}
                <rect x="130" y="32" width="40" height="16" rx="2" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
                <text x="150" y="25" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">Resistor R</text>

                {/* Capacitor C */}
                <line x1="210" y1="85" x2="230" y2="85" stroke="#38bdf8" strokeWidth="3" />
                <line x1="210" y1="95" x2="230" y2="95" stroke="#38bdf8" strokeWidth="3" />
                <text x="245" y="93" fill="#38bdf8" fontSize="10" fontWeight="bold">Capacitor C</text>

                {/* DC Battery V0 */}
                <line x1="30" y1="85" x2="50" y2="85" stroke="#ef4444" strokeWidth="3" />
                <line x1="35" y1="95" x2="45" y2="95" stroke="#94a3b8" strokeWidth="2" />
                <text x="15" y="93" fill="#ef4444" fontSize="10" fontWeight="bold">V₀</text>

                <text x="130" y="160" fill="#94a3b8" fontSize="9" textAnchor="middle">DC RC Series Loop</text>
              </g>

              {/* Right Side: Exponential Voltage Charging Graph */}
              <g transform="translate(340, 20)">
                <rect x="0" y="0" width="280" height="170" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
                {/* Axes */}
                <line x1="40" y1="140" x2="260" y2="140" stroke="#64748b" strokeWidth="1.5" />
                <line x1="40" y1="30" x2="40" y2="140" stroke="#64748b" strokeWidth="1.5" />
                <text x="260" y="155" fill="#94a3b8" fontSize="9">Time t</text>
                <text x="40" y="22" fill="#94a3b8" fontSize="9" textAnchor="middle">Voltage Vc(t)</text>

                {/* Max Voltage V0 asymptote */}
                <line x1="40" y1="45" x2="260" y2="45" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 3" />
                <text x="25" y="48" fill="#ef4444" fontSize="9">V₀</text>

                {/* 63.2% V0 Mark (1 Time Constant tau) */}
                <line x1="40" y1="80" x2="110" y2="80" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="110" y1="80" x2="110" y2="140" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
                <text x="110" y="152" fill="#f59e0b" fontSize="9" fontWeight="bold" textAnchor="middle">τ = RC</text>
                <text x="22" y="83" fill="#f59e0b" fontSize="8">63.2%</text>

                {/* Exponential Curve: V(t) = V0(1 - e^-t/RC) */}
                <path d="M 40,140 Q 90,55 260,46" fill="none" stroke="#10b981" strokeWidth="3" />
                <text x="140" y="70" fill="#34d399" fontSize="10" fontWeight="bold">Vc = V₀(1 - e^(-t/RC))</text>
              </g>

              {level >= 2 && (
                <g transform="translate(30, 205)">
                  <rect x="0" y="0" width="590" height="28" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x="15" y="18" fill="#10b981" fontSize="11" fontWeight="bold">Physical Law:</text>
                  <text x="120" y="18" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                    At t = τ = RC, capacitor reaches 63.2% charge | At t = 5τ, fully charged (99.3%)
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-emerald-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'During charging, current starts at maximum (I = V0/R) and exponentially drops to zero, while the capacitor voltage grows asymptotically toward V0. The product RC dictates the speed of the circuit.'}
              </span>
            </div>
          </div>
        );

      // 9. Carnot Engine & Thermodynamic P-V Cycle
      case 'carnot_engine':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-amber-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Flame className="w-4 h-4 text-amber-400" />
                {title || 'Thermodynamics: Carnot Heat Engine & Reversible P-V Cycle'}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 250" className="w-full h-auto max-h-56">
              <defs>
                <marker id="pvArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Axes */}
              <line x1="60" y1="200" x2="580" y2="200" stroke="#64748b" strokeWidth="2" />
              <line x1="60" y1="30" x2="60" y2="200" stroke="#64748b" strokeWidth="2" />
              <text x="585" y="204" fill="#94a3b8" fontSize="10">Volume V</text>
              <text x="60" y="22" fill="#94a3b8" fontSize="10" textAnchor="middle">Pressure P</text>

              {/* Shaded enclosed Work area W */}
              <path
                d="M 180,60 Q 270,85 360,110 Q 420,155 460,180 Q 340,165 240,150 Q 200,105 180,60"
                fill="#f59e0b"
                fillOpacity="0.15"
              />

              {/* Carnot 4 Processes */}
              {/* 1 -> 2: Isothermal Expansion at TH */}
              <path d="M 180,60 Q 270,85 360,110" fill="none" stroke="#ef4444" strokeWidth="3" markerEnd="url(#pvArr)" />
              <text x="250" y="70" fill="#ef4444" fontSize="10" fontWeight="bold">1 ➜ 2: Isothermal (T_H, Heat in Q_H)</text>

              {/* 2 -> 3: Adiabatic Expansion */}
              <path d="M 360,110 Q 420,155 460,180" fill="none" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#pvArr)" />
              <text x="430" y="140" fill="#f59e0b" fontSize="10" fontWeight="bold">2 ➜ 3: Adiabatic</text>

              {/* 3 -> 4: Isothermal Compression at TC */}
              <path d="M 460,180 Q 340,165 240,150" fill="none" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#pvArr)" />
              <text x="310" y="180" fill="#38bdf8" fontSize="10" fontWeight="bold">3 ➜ 4: Isothermal (T_C, Heat out Q_C)</text>

              {/* 4 -> 1: Adiabatic Compression */}
              <path d="M 240,150 Q 200,105 180,60" fill="none" stroke="#10b981" strokeWidth="3" markerEnd="url(#pvArr)" />
              <text x="140" y="125" fill="#10b981" fontSize="10" fontWeight="bold">4 ➜ 1: Adiabatic</text>

              {/* Center Work label */}
              <text x="300" y="130" fill="#fbbf24" fontSize="12" fontWeight="bold" textAnchor="middle">
                Net Work W = ∮ P dV
              </text>

              {/* State Points */}
              <circle cx="180" cy="60" r="4" fill="#ffffff" />
              <text x="170" y="55" fill="#ffffff" fontSize="10" fontWeight="bold">(P1, V1)</text>
              <circle cx="360" cy="110" r="4" fill="#ffffff" />
              <text x="375" y="110" fill="#ffffff" fontSize="10" fontWeight="bold">(P2, V2)</text>
              <circle cx="460" cy="180" r="4" fill="#ffffff" />
              <text x="475" y="185" fill="#ffffff" fontSize="10" fontWeight="bold">(P3, V3)</text>
              <circle cx="240" cy="150" r="4" fill="#ffffff" />
              <text x="225" y="165" fill="#ffffff" fontSize="10" fontWeight="bold">(P4, V4)</text>

              {level >= 2 && (
                <g transform="translate(60, 215)">
                  <rect x="0" y="0" width="520" height="26" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x="15" y="17" fill="#f59e0b" fontSize="11" fontWeight="bold">Maximum Carnot Efficiency:</text>
                  <text x="210" y="17" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                    η = 1 - T_C / T_H = W_net / Q_H
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-amber-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'The Carnot engine represents the theoretical ceiling of thermodynamic efficiency for any heat engine operating between temperatures TH and TC. The enclosed area on the P-V indicator diagram represents total net mechanical work extracted per cycle.'}
              </span>
            </div>
          </div>
        );

      // 10. Circular Motion: Centripetal Force & Velocity
      case 'circular_motion':
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-orange-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-orange-400 flex items-center gap-1.5 uppercase tracking-wider">
                <RotateCw className="w-4 h-4 text-orange-400" />
                {title || 'Mechanics: Uniform Circular Motion & Centripetal Acceleration'}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 240" className="w-full h-auto max-h-56">
              <defs>
                <marker id="circV" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#10b981" />
                </marker>
                <marker id="circFc" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f43f5e" />
                </marker>
              </defs>

              {/* Circular Path */}
              <circle cx="325" cy="120" r="85" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="4 3" />
              {/* Center point */}
              <circle cx="325" cy="120" r="4" fill="#ffffff" />
              <text x="325" y="140" fill="#94a3b8" fontSize="10" textAnchor="middle">Center O</text>

              {/* Radius line to mass at (410, 120) */}
              <line x1="325" y1="120" x2="410" y2="120" stroke="#f59e0b" strokeWidth="2" strokeDasharray="2 2" />
              <text x="365" y="115" fill="#f59e0b" fontSize="10" fontWeight="bold">Radius r</text>

              {/* Moving Particle at (410, 120) */}
              <circle cx="410" cy="120" r="7" fill="#f97316" />
              <text x="430" y="125" fill="#ffffff" fontSize="11" fontWeight="bold">Mass m</text>

              {/* Tangential Velocity Vector (Upward) */}
              <line x1="410" y1="120" x2="410" y2="40" stroke="#10b981" strokeWidth="3" markerEnd="url(#circV)" />
              <text x="420" y="65" fill="#10b981" fontSize="11" fontWeight="bold">Tangential Velocity ⃗v</text>

              {/* Inward Centripetal Acceleration / Force (Toward Center) */}
              <line x1="410" y1="120" x2="345" y2="120" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#circFc)" />
              <text x="375" y="95" fill="#f43f5e" fontSize="10" fontWeight="bold">Fc = mv²/r</text>

              {/* Angle of rotation omega */}
              <path d="M 325,85 A 35 35 0 0 1 360,120" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#circV)" />
              <text x="350" y="95" fill="#38bdf8" fontSize="10" fontWeight="bold">ω (rad/s)</text>

              {level >= 2 && (
                <g transform="translate(50, 205)">
                  <rect x="0" y="0" width="550" height="26" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x="15" y="17" fill="#f97316" fontSize="11" fontWeight="bold">Key Relations:</text>
                  <text x="130" y="17" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                    v = ω · r | Centripetal ac = v²/r = ω²r | Centripetal Force Fc = m v²/r
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-orange-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'Even when speed is constant in uniform circular motion, the direction of velocity changes continuously. This generates inward centripetal acceleration (ac = v²/r) perpendicular to velocity at every instant.'}
              </span>
            </div>
          </div>
        );

      // Default fallback: Newton's Laws & FBD
      case 'newton':
      default:
        return (
          <div className="relative w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-rose-500/20 overflow-hidden select-none">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Activity className="w-4 h-4 text-rose-400" />
                {title || "Newton's Laws of Motion & Free Body Force Diagram"}
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <svg viewBox="0 0 650 230" className="w-full h-auto max-h-56">
              <defs>
                <marker id="forceArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f43f5e" />
                </marker>
                <marker id="normArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
                </marker>
                <marker id="fricArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#f59e0b" />
                </marker>
              </defs>

              <line x1="40" y1="160" x2="610" y2="160" stroke="#475569" strokeWidth="3" />
              {[60, 110, 160, 210, 260, 310, 360, 410, 460, 510, 560].map((rx, idx) => (
                <line key={idx} x1={rx} y1="160" x2={rx - 15} y2="175" stroke="#334155" strokeWidth="1.5" />
              ))}

              <g transform="translate(240, 90)">
                <rect x="0" y="0" width="140" height="70" rx="8" fill="#1e293b" stroke="#f43f5e" strokeWidth="2" />
                <text x="70" y="38" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle">
                  Body (Mass m)
                </text>
                <text x="70" y="55" fill="#94a3b8" fontSize="10" textAnchor="middle">
                  Velocity ⃗v ➜
                </text>

                {/* Normal Reaction Force N */}
                <line x1="70" y1="0" x2="70" y2="-50" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#normArr)" />
                <text x="80" y="-35" fill="#38bdf8" fontSize="11" fontWeight="bold">Normal N = mg</text>

                {/* Gravitational Force W = mg */}
                <line x1="70" y1="70" x2="70" y2="120" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#normArr)" />
                <text x="80" y="105" fill="#38bdf8" fontSize="11" fontWeight="bold">Weight W = mg</text>

                {/* Retarding Friction Force fk */}
                <line x1="0" y1="65" x2="-75" y2="65" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#fricArr)" />
                <text x="-140" y="55" fill="#f59e0b" fontSize="11" fontWeight="bold">Friction fk = μk N</text>

                {/* Deceleration / Applied Force */}
                <line x1="140" y1="35" x2="195" y2="35" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#forceArr)" />
                <text x="145" y="25" fill="#f43f5e" fontSize="10" fontWeight="bold">Deceleration a = -fk/m</text>
              </g>

              {level >= 2 && (
                <g transform="translate(40, 195)">
                  <rect x="0" y="0" width="570" height="28" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x="15" y="18" fill="#f43f5e" fontSize="11" fontWeight="bold">Work-Energy Braking:</text>
                  <text x="160" y="18" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                    ½ m v² = fk · s ⟹ Stopping Distance s = v² / (2 μk g)
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2.5">
              <span className="text-rose-400 font-bold shrink-0 mt-0.5">💡 Core Takeaway:</span>
              <span>
                {caption ||
                  'Newton’s Second Law connects net external force directly to rate of change of momentum (ΣF = ma). For a vehicle under braking, friction converts kinetic energy into heat over stopping distance s = v²/(2μg).'}
              </span>
            </div>
          </div>
        );
    }
  };

  return <div className={`my-4 w-full ${className}`}>{renderDiagram()}</div>;
};
