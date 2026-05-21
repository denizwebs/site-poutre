import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeDecor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const group = new THREE.Group();
    group.position.set(window.innerWidth < 900 ? 0 : 0.65, -0.03, 0);
    scene.add(group);

    const coreGeometry = new THREE.IcosahedronGeometry(2.15, 4);
    const volumeMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const volume = new THREE.Mesh(coreGeometry, volumeMaterial);
    volume.rotation.set(0.3, -0.4, 0.18);
    group.add(volume);

    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    const shellGeometry = new THREE.TorusKnotGeometry(1.92, 0.008, 220, 8, 2, 5);
    const shellMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.24,
    });
    const shell = new THREE.Mesh(shellGeometry, shellMaterial);
    shell.rotation.x = 0.9;
    group.add(shell);

    const ringMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.13,
    });

    for (let index = 0; index < 5; index += 1) {
      const curve = new THREE.EllipseCurve(0, 0, 2.35 + index * 0.16, 0.8 + index * 0.04, 0, Math.PI * 2);
      const points = curve.getPoints(160).map((point) => new THREE.Vector3(point.x, point.y, 0));
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), ringMaterial);
      line.rotation.x = 1.1 + index * 0.16;
      line.rotation.y = 0.25 + index * 0.08;
      group.add(line);
    }

    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const radius = 1.9 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({
        color: 0xe8eef7,
        size: 0.022,
        transparent: true,
        opacity: 0.5,
      }),
    );
    group.add(particles);

    let raf = 0;
    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      group.scale.setScalar(window.innerWidth < 700 ? 0.46 : 0.98);
      group.position.set(window.innerWidth < 900 ? 0 : 0.65, window.innerWidth < 700 ? -0.32 : -0.03, 0);
    };

    const animate = () => {
      if (!reducedMotion) {
        core.rotation.y += 0.0018;
        core.rotation.x += 0.0008;
        shell.rotation.z -= 0.0016;
        particles.rotation.y += 0.0009;
      }
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      coreGeometry.dispose();
      volumeMaterial.dispose();
      coreMaterial.dispose();
      shellGeometry.dispose();
      shellMaterial.dispose();
      ringMaterial.dispose();
      particlesGeometry.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 opacity-85 md:opacity-95" />;
}
