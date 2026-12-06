import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../../lib/gsapConfig';

interface Hero3DCanvasProps {
  activeSlide: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

export function Hero3DCanvas({ activeSlide, pointerRef }: Hero3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const targetRotationRef = useRef(0);

  useEffect(() => {
    targetRotationRef.current = activeSlide * (Math.PI / 3);
  }, [activeSlide]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 9.2);

    // Subtle atmospheric lighting
    const ambientLight = new THREE.AmbientLight(0xf4f1eb, 0.75);
    scene.add(ambientLight);

    const warmKeyLight = new THREE.DirectionalLight(0xf4f1eb, 1.5);
    warmKeyLight.position.set(6, 9, 6);
    scene.add(warmKeyLight);

    const crimsonRimLight = new THREE.PointLight(0xb1111a, 3.2, 22);
    crimsonRimLight.position.set(-4.5, 2.5, 4);
    scene.add(crimsonRimLight);

    const pavilionGroup = new THREE.Group();
    // Position slightly right-of-center on desktop so headline stays balanced
    const updateGroupPlacement = (w: number) => {
      if (w >= 1024) {
        pavilionGroup.position.set(2.15, 0.35, 0);
        pavilionGroup.scale.setScalar(1.05);
      } else if (w >= 640) {
        pavilionGroup.position.set(0.8, 0.75, -0.5);
        pavilionGroup.scale.setScalar(0.82);
      } else {
        pavilionGroup.position.set(0, 1.0, -1.2);
        pavilionGroup.scale.setScalar(0.68);
      }
    };
    updateGroupPlacement(width);
    scene.add(pavilionGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    const addArchitecturalVolume = (
      dims: [number, number, number],
      pos: [number, number, number],
      edgeColor: number,
      edgeOpacity: number,
      fillColor: number,
      fillOpacity: number
    ) => {
      const boxGeo = new THREE.BoxGeometry(...dims);
      const edgesGeo = new THREE.EdgesGeometry(boxGeo);
      geometriesToDispose.push(boxGeo, edgesGeo);

      const fillMat = new THREE.MeshStandardMaterial({
        color: fillColor,
        transparent: true,
        opacity: fillOpacity,
        roughness: 0.35,
        metalness: 0.45,
        depthWrite: false,
      });
      const edgeMat = new THREE.LineBasicMaterial({
        color: edgeColor,
        transparent: true,
        opacity: edgeOpacity,
      });
      materialsToDispose.push(fillMat, edgeMat);

      const mesh = new THREE.Mesh(boxGeo, fillMat);
      mesh.position.set(...pos);
      const lines = new THREE.LineSegments(edgesGeo, edgeMat);
      lines.position.set(...pos);

      pavilionGroup.add(mesh);
      pavilionGroup.add(lines);
    };

    // Sculptural 3D Cantilevered Modernist Residence Composition
    // Ground plinth
    addArchitecturalVolume([4.6, 0.22, 3.0], [0, -1.35, 0], 0xf4f1eb, 0.32, 0x191b20, 0.22);
    // Main living volume
    addArchitecturalVolume([3.6, 1.25, 2.2], [-0.25, -0.6, 0], 0xf4f1eb, 0.44, 0x16181e, 0.28);
    // Double-height glass atrium core
    addArchitecturalVolume([1.5, 2.3, 1.6], [0.85, -0.08, 0.25], 0xd9d1c7, 0.55, 0x262932, 0.18);
    // Upper cantilevered slab (signature overhang)
    addArchitecturalVolume([4.5, 0.36, 2.45], [-0.45, 0.58, 0.3], 0xf4f1eb, 0.65, 0xf4f1eb, 0.08);
    // Rooftop floating pavilion frame
    addArchitecturalVolume([2.35, 0.85, 1.5], [-0.75, 1.2, 0.1], 0xd1343d, 0.72, 0xb1111a, 0.07);
    // Vertical architectural fin accents
    addArchitecturalVolume([0.1, 2.2, 0.5], [-1.85, -0.1, 0.95], 0xf4f1eb, 0.5, 0xf4f1eb, 0.12);
    addArchitecturalVolume([0.1, 2.2, 0.5], [-1.35, -0.1, 0.95], 0xf4f1eb, 0.42, 0xf4f1eb, 0.1);
    addArchitecturalVolume([0.1, 1.6, 0.45], [1.7, -0.45, 0.85], 0xd1343d, 0.65, 0xb1111a, 0.14);

    // Architectural Datum Floor Grid
    const gridHelper = new THREE.GridHelper(11, 22, 0xb1111a, 0xf4f1eb);
    gridHelper.position.set(0, -1.52, 0);
    const gridMat = gridHelper.material;
    if (Array.isArray(gridMat)) {
      gridMat.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.14;
        materialsToDispose.push(m);
      });
    } else {
      gridMat.transparent = true;
      gridMat.opacity = 0.14;
      materialsToDispose.push(gridMat);
    }
    geometriesToDispose.push(gridHelper.geometry);
    pavilionGroup.add(gridHelper);

    // Subtle Floating Architectural Coordinate Particles
    const particleCount = 110;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 14;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf4f1eb,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    geometriesToDispose.push(particleGeo);
    materialsToDispose.push(particleMat);
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let animFrame = 0;
    const clock = new THREE.Clock();
    let currentOrbitY = 0;
    let currentTiltX = 0.18;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      const desiredOrbitY =
        targetRotationRef.current + (reduced ? 0 : elapsed * 0.12) + px * 0.45;
      const desiredTiltX = 0.18 + py * 0.22;

      currentOrbitY += (desiredOrbitY - currentOrbitY) * 0.05;
      currentTiltX += (desiredTiltX - currentTiltX) * 0.05;

      pavilionGroup.rotation.y = currentOrbitY;
      pavilionGroup.rotation.x = currentTiltX;

      if (!reduced) {
        pavilionGroup.position.y += Math.sin(elapsed * 0.9) * 0.0008;
        particles.rotation.y = elapsed * 0.025;
      }

      renderer.render(scene, camera);
      if (!reduced) {
        animFrame = window.requestAnimationFrame(animate);
      }
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateGroupPlacement(w);
      if (reduced) renderer.render(scene, camera);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animFrame);
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 z-[2] pointer-events-none opacity-85"
    />
  );
}
