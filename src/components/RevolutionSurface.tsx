import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Line } from '@react-three/drei';
import { Example } from '../examples';

interface Props {
  example: Example;
  angle: number;
  wireframe: boolean;
  showCrossSection: boolean;
  crossSectionX: number;
}

export function RevolutionSurface({ example, angle, wireframe, showCrossSection, crossSectionX }: Props) {
  const { f, domain } = example;
  const [a, b] = domain;
  const numPoints = 100;

  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= numPoints; i++) {
      const x = a + (i / numPoints) * (b - a);
      const y = f(x);
      // LatheGeometry revolves around Y axis.
      // We map (x, y) to (y, x) for LatheGeometry,
      // then rotate the mesh by -90 degrees around Z.
      pts.push(new THREE.Vector2(y, x));
    }
    return pts;
  }, [f, a, b]);

  const curvePoints = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= numPoints; i++) {
      const x = a + (i / numPoints) * (b - a);
      const y = f(x);
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return pts;
  }, [f, a, b]);

  const crossSectionRadius = f(crossSectionX);

  return (
    <group>
      {/* The Surface */}
      {angle > 0 && (
        <mesh rotation={[0, 0, -Math.PI / 2]}>
          <latheGeometry args={[points, 64, 0, angle]} />
          <meshStandardMaterial
            color="#3b82f6"
            side={THREE.DoubleSide}
            wireframe={wireframe}
            transparent
            opacity={0.8}
            roughness={0.4}
            metalness={0.1}
          />
        </mesh>
      )}

      {/* The original curve */}
      <Line points={curvePoints} color="#ef4444" lineWidth={3} />

      {/* The Cross Section */}
      {showCrossSection && angle > 0 && crossSectionRadius > 0 && (
        <group position={[crossSectionX, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <mesh>
            <cylinderGeometry args={[crossSectionRadius, crossSectionRadius, 0.05, 64, 1, false, 0, angle]} />
            <meshStandardMaterial color="#f59e0b" side={THREE.DoubleSide} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[crossSectionRadius, crossSectionRadius, 0.06, 64, 1, true, 0, angle]} />
            <meshBasicMaterial color="#b45309" side={THREE.DoubleSide} wireframe />
          </mesh>
        </group>
      )}
    </group>
  );
}
