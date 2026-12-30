import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js WebGL centerpiece representing a precision-machined industrial core
 * with orbital telemetry rings and wireframe nodes. Disposes all GPU resources cleanly.
 */
export default function HeroHardware3D({ className = '' }) {
  const containerRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let scene;
    let camera;
    let rafId = null;
    const disposables = [];

    try {
      scene = new THREE.Scene();

      const width = container.clientWidth || 600;
      const height = container.clientHeight || 600;

      camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, 0.1, 6.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Studio Industrial Lighting Rig
      const ambient = new THREE.AmbientLight(0xd8d8df, 0.55);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(5, 6, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x8899bb, 1.3);
      rimLight.position.set(-5, -2, -4);
      scene.add(rimLight);

      const signalLight = new THREE.PointLight(0xff4d00, 7, 14, 1.4);
      signalLight.position.set(2.2, -1.6, 2.8);
      scene.add(signalLight);

      // Root Assembly
      const root = new THREE.Group();
      scene.add(root);

      // 1. Machined dark gunmetal faceted core
      const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x1a1a20,
        metalness: 0.92,
        roughness: 0.24,
        flatShading: true,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      root.add(coreMesh);
      disposables.push(coreGeo, coreMat);

      // 2. Wireframe precision overlay cage
      const cageGeo = new THREE.IcosahedronGeometry(1.24, 1);
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0xf4f4f0,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      });
      const cageMesh = new THREE.Mesh(cageGeo, cageMat);
      root.add(cageMesh);
      disposables.push(cageGeo, cageMat);

      // 3. Inner luminous signal-orange harmonic nucleus
      const nucleusGeo = new THREE.OctahedronGeometry(0.46, 0);
      const nucleusMat = new THREE.MeshStandardMaterial({
        color: 0xff4d00,
        emissive: 0xff4d00,
        emissiveIntensity: 0.85,
        metalness: 0.4,
        roughness: 0.2,
        wireframe: true,
      });
      const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
      root.add(nucleusMesh);
      disposables.push(nucleusGeo, nucleusMat);

      // 4. Orbital Machined Ring A (Titanium primary)
      const ringAGeo = new THREE.TorusGeometry(1.86, 0.032, 18, 128);
      const ringAMat = new THREE.MeshStandardMaterial({
        color: 0xc2c3c9,
        metalness: 0.95,
        roughness: 0.18,
      });
      const ringAGroup = new THREE.Group();
      ringAGroup.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
      const ringAMesh = new THREE.Mesh(ringAGeo, ringAMat);
      ringAGroup.add(ringAMesh);
      root.add(ringAGroup);
      disposables.push(ringAGeo, ringAMat);

      // Telemetry nodes along Ring A
      const nodeGeo = new THREE.SphereGeometry(0.052, 12, 12);
      const nodeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf4f4f0 });
      const nodeSignalMat = new THREE.MeshBasicMaterial({ color: 0xff4d00 });
      disposables.push(nodeGeo, nodeWhiteMat, nodeSignalMat);

      for (let i = 0; i < 6; i += 1) {
        const angle = (i / 6) * Math.PI * 2;
        const node = new THREE.Mesh(nodeGeo, i % 3 === 0 ? nodeSignalMat : nodeWhiteMat);
        node.position.set(Math.cos(angle) * 1.86, Math.sin(angle) * 1.86, 0);
        ringAGroup.add(node);
      }

      // 5. Orbital Precision Ring B (Thin Signal Hairline)
      const ringBGeo = new THREE.TorusGeometry(2.22, 0.011, 10, 140);
      const ringBMat = new THREE.MeshBasicMaterial({
        color: 0xff4d00,
        transparent: true,
        opacity: 0.72,
      });
      const ringBGroup = new THREE.Group();
      ringBGroup.rotation.set(-Math.PI * 0.24, Math.PI * 0.3, 0);
      ringBGroup.add(new THREE.Mesh(ringBGeo, ringBMat));
      root.add(ringBGroup);
      disposables.push(ringBGeo, ringBMat);

      // 6. Outer Gimbal Ring C (Dark anodized segmented)
      const ringCGeo = new THREE.TorusGeometry(2.58, 0.018, 8, 96);
      const ringCMat = new THREE.MeshStandardMaterial({
        color: 0x3b3d46,
        metalness: 0.88,
        roughness: 0.35,
      });
      const ringCGroup = new THREE.Group();
      ringCGroup.rotation.set(Math.PI * 0.48, -Math.PI * 0.16, 0);
      ringCGroup.add(new THREE.Mesh(ringCGeo, ringCMat));
      root.add(ringCGroup);
      disposables.push(ringCGeo, ringCMat);

      // 7. Radial calibration tick marks around outer ring
      const tickGeo = new THREE.BoxGeometry(0.018, 0.11, 0.018);
      const tickMat = new THREE.MeshBasicMaterial({
        color: 0xf4f4f0,
        transparent: true,
        opacity: 0.38,
      });
      disposables.push(tickGeo, tickMat);

      for (let i = 0; i < 24; i += 1) {
        const angle = (i / 24) * Math.PI * 2;
        const tick = new THREE.Mesh(tickGeo, i % 6 === 0 ? nodeSignalMat : tickMat);
        tick.position.set(Math.cos(angle) * 2.58, Math.sin(angle) * 2.58, 0);
        tick.rotation.z = angle + Math.PI / 2;
        ringCGroup.add(tick);
      }

      // 8. Ambient orbital dust particles
      const pCount = 120;
      const pPositions = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i += 1) {
        const r = 2.8 + Math.random() * 2.1;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pPositions[i * 3 + 2] = r * Math.cos(phi);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xf4f4f0,
        size: 0.025,
        transparent: true,
        opacity: 0.35,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);
      disposables.push(pGeo, pMat);

      // Mouse parallax & scroll coupling
      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };
      let scrollFactor = 0;

      const onPointerMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetPointer.x = nx;
        targetPointer.y = ny;
      };

      const onScroll = () => {
        scrollFactor = Math.min(1.5, window.scrollY / Math.max(window.innerHeight, 1));
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });

      // Resize observer
      const resize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || 600;
        const h = container.clientHeight || 600;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const ro = new ResizeObserver(resize);
      ro.observe(container);

      // Render loop
      const clock = new THREE.Clock();

      const renderFrame = () => {
        const t = clock.getElapsedTime();
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

        root.rotation.y = t * 0.16 + currentPointer.x * 0.42 + scrollFactor * 1.1;
        root.rotation.x = currentPointer.y * 0.28 + scrollFactor * 0.38;

        coreMesh.rotation.z = -t * 0.12;
        cageMesh.rotation.y = -t * 0.2;
        nucleusMesh.rotation.y = -t * 0.7;
        nucleusMesh.rotation.x = t * 0.4;

        ringAGroup.rotation.z = t * 0.22;
        ringBGroup.rotation.z = -t * 0.34;
        ringCGroup.rotation.z = t * 0.09;
        particles.rotation.y = -t * 0.04;

        renderer.render(scene, camera);
      };

      if (prefersReduced) {
        renderFrame();
      } else {
        const loop = () => {
          renderFrame();
          rafId = requestAnimationFrame(loop);
        };
        rafId = requestAnimationFrame(loop);
      }

      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        ro.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        disposables.forEach((d) => d.dispose?.());
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglError(true);
      return undefined;
    }
  }, []);

  if (webglError) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="w-64 h-64 rounded-full border border-white/15 flex items-center justify-center relative">
          <div className="w-44 h-44 rounded-full border border-signal/50 animate-pulse" />
          <div className="w-24 h-24 border border-titanium/30 rotate-45 absolute" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG"
      aria-label="Interactive 3D hardware core"
      className={`w-full h-full ${className}`}
    />
  );
}
