/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Html } from '@react-three/drei';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';
import { Play, Pause, RotateCcw, Box, Layers, Settings2, Info } from 'lucide-react';
import { examples } from './examples';
import { RevolutionSurface } from './components/RevolutionSurface';

export default function App() {
  const [selectedExampleId, setSelectedExampleId] = useState(examples[0].id);
  const example = examples.find(e => e.id === selectedExampleId) || examples[0];

  const [angle, setAngle] = useState(Math.PI * 2);
  const [crossSectionX, setCrossSectionX] = useState((example.domain[0] + example.domain[1]) / 2);
  const [showCrossSection, setShowCrossSection] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Animation loop for the angle
  React.useEffect(() => {
    let animationFrameId: number;
    if (isPlaying) {
      const animate = () => {
        setAngle(prev => {
          if (prev >= Math.PI * 2) return 0;
          return Math.min(prev + 0.02, Math.PI * 2);
        });
        animationFrameId = requestAnimationFrame(animate);
      };
      animate();
    }
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying]);

  // Reset crossSectionX when example changes
  React.useEffect(() => {
    setCrossSectionX((example.domain[0] + example.domain[1]) / 2);
    setAngle(Math.PI * 2);
    setIsPlaying(false);
  }, [example]);

  const volume = useMemo(() => {
    const n = 1000;
    const dx = (example.domain[1] - example.domain[0]) / n;
    let sum = Math.pow(example.f(example.domain[0]), 2) + Math.pow(example.f(example.domain[1]), 2);
    for (let i = 1; i < n; i++) {
      const x = example.domain[0] + i * dx;
      sum += Math.pow(example.f(x), 2) * (i % 2 === 0 ? 2 : 4);
    }
    return (sum * dx / 3) * Math.PI * (angle / (Math.PI * 2));
  }, [example, angle]);

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Sidebar */}
      <div className="w-96 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Box className="w-6 h-6 text-blue-600" />
            Sólidos de Revolución
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Visualiza volúmenes generados al rotar una función alrededor del eje X.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Examples List */}
          <section>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Ejemplos</h2>
            <div className="space-y-2">
              {examples.map(ex => (
                <button
                  key={ex.id}
                  onClick={() => setSelectedExampleId(ex.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                    selectedExampleId === ex.id
                      ? 'bg-blue-50 border-blue-200 border text-blue-700 shadow-sm'
                      : 'bg-white border-transparent border hover:bg-slate-50 hover:border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="font-medium">{ex.name}</div>
                  <div className="text-xs mt-1 opacity-80 line-clamp-1">{ex.description}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Controls */}
          <section>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Settings2 className="w-4 h-4" /> Controles
            </h2>
            
            <div className="space-y-6 bg-slate-50 p-5 rounded-2xl border border-slate-100">
              {/* Angle Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Ángulo de rotación</label>
                  <span className="text-xs font-mono bg-white px-2 py-1 rounded border border-slate-200 text-slate-600">
                    {(angle / Math.PI).toFixed(2)}π rad
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max={Math.PI * 2}
                    step="0.01"
                    value={angle}
                    onChange={(e) => {
                      setAngle(parseFloat(e.target.value));
                      setIsPlaying(false);
                    }}
                    className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <button 
                    onClick={() => { setAngle(Math.PI * 2); setIsPlaying(false); }}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors"
                    title="Resetear ángulo"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="h-px bg-slate-200 w-full" />

              {/* Cross Section Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Posición de corte (x)</label>
                  <span className="text-xs font-mono bg-white px-2 py-1 rounded border border-slate-200 text-slate-600">
                    {crossSectionX.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={example.domain[0]}
                  max={example.domain[1]}
                  step="0.01"
                  value={crossSectionX}
                  onChange={(e) => setCrossSectionX(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  disabled={!showCrossSection}
                />
              </div>

              {/* Toggles */}
              <div className="flex flex-col gap-3 pt-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-10 h-5 rounded-full transition-colors relative ${showCrossSection ? 'bg-amber-500' : 'bg-slate-300'}`}>
                    <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${showCrossSection ? 'translate-x-5' : 'translate-x-0'}`} />
                  </div>
                  <input type="checkbox" className="hidden" checked={showCrossSection} onChange={(e) => setShowCrossSection(e.target.checked)} />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Mostrar sección transversal</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-10 h-5 rounded-full transition-colors relative ${wireframe ? 'bg-blue-600' : 'bg-slate-300'}`}>
                    <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${wireframe ? 'translate-x-5' : 'translate-x-0'}`} />
                  </div>
                  <input type="checkbox" className="hidden" checked={wireframe} onChange={(e) => setWireframe(e.target.checked)} />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Modo malla (Wireframe)</span>
                </label>
              </div>
            </div>
          </section>

          {/* Math Info */}
          <section className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
            <h2 className="text-xs font-semibold text-blue-800 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Info className="w-4 h-4" /> Información Matemática
            </h2>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-slate-500 mb-1">Función:</div>
                <div className="bg-white px-3 py-2 rounded-lg border border-slate-200 overflow-x-auto">
                  <InlineMath math={example.formula} />
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Integral del Volumen:</div>
                <div className="bg-white px-3 py-2 rounded-lg border border-slate-200 overflow-x-auto">
                  <BlockMath math={example.integral} />
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Volumen Actual:</div>
                <div className="bg-white px-3 py-2 rounded-lg border border-slate-200 font-mono text-sm text-blue-700">
                  V ≈ {volume.toFixed(4)} u³
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* 3D Viewer */}
      <div className="flex-1 relative bg-slate-100">
        <Canvas camera={{ position: [5, 5, 8], fov: 45 }}>
          <color attach="background" args={['#f8fafc']} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <directionalLight position={[-10, -10, -5]} intensity={0.3} />
          
          <RevolutionSurface 
            example={example} 
            angle={angle} 
            wireframe={wireframe} 
            showCrossSection={showCrossSection} 
            crossSectionX={crossSectionX} 
          />
          
          <OrbitControls makeDefault />
          <Grid infiniteGrid fadeDistance={30} sectionColor="#cbd5e1" cellColor="#e2e8f0" position={[0, -3, 0]} />
          
          {/* Axes */}
          <axesHelper args={[10]} />
          <Html position={[10.5, 0, 0]} center>
            <div className="text-xs font-bold text-red-500 bg-white/80 px-1 rounded">X</div>
          </Html>
          <Html position={[0, 10.5, 0]} center>
            <div className="text-xs font-bold text-green-500 bg-white/80 px-1 rounded">Y</div>
          </Html>
          <Html position={[0, 0, 10.5]} center>
            <div className="text-xs font-bold text-blue-500 bg-white/80 px-1 rounded">Z</div>
          </Html>
        </Canvas>
        
        {/* Overlay Instructions */}
        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-3 rounded-xl shadow-sm border border-slate-200 pointer-events-none">
          <p className="text-sm text-slate-600 flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Arrastra para rotar • Scroll para zoom
          </p>
        </div>
      </div>
    </div>
  );
}

