import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Lightweight studio-lit Three.js translucent glass & brushed chrome organic sculpture.
 * Builds a procedural PMREM studio environment map (no external HDR download),
 * renders a sculpted torus-knot glass shell enclosing a dark-chrome harmonic core
 * with orbiting glass satellite rings and soft lavender rim illumination.
 */
export default function HeroSculpture({ fallbackImage }) {
  const containerRef = useRef(null);
  const [webglReady, setWebglReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFailed(true);
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 720;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.35);

    // Procedural Studio Environment Map for crisp glass/chrome reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#09090B');

    const createSoftbox = (color, intensity, position, scale) => {
      const geo = new THREE.PlaneGeometry(1, 1);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...position);
      mesh.scale.set(...scale);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
    };

    // High-contrast studio light strips (warm ivory key, lavender rim, violet bounce)
    createSoftbox('#F5F3F0', 3.4, [6, 5, 4], [7, 2.2, 1]);
    createSoftbox('#C4B5FD', 3.0, [-6, 3.5, 2], [5, 3, 1]);
    createSoftbox('#7C3AED', 2.8, [0, -6, 1], [10, 4, 1]);
    createSoftbox('#E4E4E7', 2.2, [-2, 6, -5], [8, 1.5, 1]);
    createSoftbox('#A78BFA', 2.4, [5, -2, -5], [4, 5, 1]);

    const envTarget = pmrem.fromScene(envScene, 0.035);
    scene.environment = envTarget.texture;

    // Scene lighting complementing environment reflections
    const ambient = new THREE.AmbientLight('#EDE9FE', 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#F5F3F0', 2.6);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const lavenderRim = new THREE.PointLight('#A78BFA', 38, 18, 2);
    lavenderRim.position.set(-4.2, 2.6, 3.2);
    scene.add(lavenderRim);

    const violetBack = new THREE.PointLight('#7C3AED', 42, 20, 2);
    violetBack.position.set(3.4, -3.2, -2.5);
    scene.add(violetBack);

    const coolEdge = new THREE.DirectionalLight('#C4B5FD', 1.4);
    coolEdge.position.set(-5, -3, -4);
    scene.add(coolEdge);

    // Master sculpture group
    const group = new THREE.Group();
    scene.add(group);

    // Outer translucent refractive glass organic torus-knot
    const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.42, 220, 42, 2, 3);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D8D4EC'),
      metalness: 0.14,
      roughness: 0.09,
      transmission: 0.88,
      thickness: 1.9,
      ior: 1.46,
      iridescence: 0.9,
      iridescenceIOR: 1.32,
      iridescenceThicknessRange: [120, 560],
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      attenuationColor: new THREE.Color('#8B5CF6'),
      attenuationDistance: 3.4,
      envMapIntensity: 1.55,
      transparent: true,
      opacity: 0.95,
    });
    const glassKnot = new THREE.Mesh(knotGeo, glassMat);
    group.add(glassKnot);

    // Inner obsidian-chrome sculptural core
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 5);
    const corePos = coreGeo.attributes.position;
    const baseCoords = new Float32Array(corePos.array.length);
    baseCoords.set(corePos.array);

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1B1924'),
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      iridescence: 0.65,
      emissive: new THREE.Color('#3B1D8C'),
      emissiveIntensity: 0.22,
      envMapIntensity: 1.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Architectural floating metallic halo rings
    const ringGeo1 = new THREE.TorusGeometry(2.38, 0.011, 20, 160);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: '#F5F3F0',
      metalness: 0.9,
      roughness: 0.22,
      transparent: true,
      opacity: 0.42,
    });
    const haloRing1 = new THREE.Mesh(ringGeo1, ringMat1);
    haloRing1.rotation.set(1.18, 0.35, 0.2);
    group.add(haloRing1);

    const ringGeo2 = new THREE.TorusGeometry(2.68, 0.008, 16, 160);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: '#A78BFA',
      metalness: 0.85,
      roughness: 0.25,
      emissive: '#7C3AED',
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.35,
    });
    const haloRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    haloRing2.rotation.set(0.55, -0.6, 0.9);
    group.add(haloRing2);

    // Subtle atmospheric particle constellation
    const starCount = 120;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 2.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#C4B5FD',
      size: 0.026,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    group.add(stars);

    // Subtle mouse parallax & scroll state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;
    let inView = true;

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const heroHeight = window.innerHeight || 900;
      scrollProgress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1.5);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width || 1;
      const h = entry.contentRect.height || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = null;
    const clock = new THREE.Clock();

    const renderFrame = (elapsed) => {
      // Gentle organic breathing on inner chrome core
      if (!prefersReduced) {
        const arr = corePos.array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = baseCoords[i];
          const by = baseCoords[i + 1];
          const bz = baseCoords[i + 2];
          const wave =
            Math.sin(bx * 3.1 + elapsed * 1.15) *
            Math.cos(by * 2.8 + elapsed * 0.9) *
            0.055;
          const factor = 1 + wave;
          arr[i] = bx * factor;
          arr[i + 1] = by * factor;
          arr[i + 2] = bz * factor;
        }
        corePos.needsUpdate = true;
        coreGeo.computeVertexNormals();
      }

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      const t = prefersReduced ? 0.8 : elapsed;
      glassKnot.rotation.x = 0.25 + t * 0.14 + scrollProgress * 0.85;
      glassKnot.rotation.y = t * 0.22 + pointer.x * 0.45;
      glassKnot.rotation.z = Math.sin(t * 0.25) * 0.12;

      coreMesh.rotation.y = -t * 0.3;
      coreMesh.rotation.x = t * 0.18;

      haloRing1.rotation.z = 0.2 + t * 0.12;
      haloRing2.rotation.z = 0.9 - t * 0.09;
      stars.rotation.y = t * 0.045;

      group.rotation.y = pointer.x * 0.22;
      group.rotation.x = -pointer.y * 0.16;
      group.position.y = Math.sin(t * 0.7) * 0.11 - scrollProgress * 0.4;

      // Orbiting rim light for silky specular caustics
      lavenderRim.position.x = Math.cos(t * 0.45) * 4.4;
      lavenderRim.position.y = 1.8 + Math.sin(t * 0.55) * 1.6;

      renderer.render(scene, camera);
    };

    // Paint initial frame immediately so fallback crossfades cleanly
    renderFrame(0.8);
    setWebglReady(true);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || prefersReduced) return;
      renderFrame(clock.getElapsedTime() + 0.8);
    };
    if (!prefersReduced) {
      rafId = requestAnimationFrame(animate);
    }

    const rendererNode = renderer.domElement;
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      knotGeo.dispose();
      glassMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      starGeo.dispose();
      starMat.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (rendererNode.parentNode === container) {
        container.removeChild(rendererNode);
      }
    };
  }, [prefersReduced]);

  return (
    <div className="relative h-full w-full select-none">
      {/* Subtle bespoke studio render backing shown only before WebGL paints or as fallback */}
      {fallbackImage && (!webglReady || failed) && (
        <img
          src={fallbackImage}
          alt="Abstract translucent glass and brushed chrome organic sculpture"
          className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-90 transition-opacity duration-700"
        />
      )}

      {/* Atmospheric soft violet-lavender backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.22)_0%,rgba(124,58,237,0.12)_38%,transparent_72%)] blur-[55px] animate-aura"
      />

      {/* Interactive WebGL canvas */}
      {!failed && (
        <div
          ref={containerRef}
          className={`relative z-10 h-full w-full transition-opacity duration-1000 ${
            webglReady ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="Interactive 3D translucent glass and chrome sculpture"
          role="img"
        />
      )}
    </div>
  );
}
