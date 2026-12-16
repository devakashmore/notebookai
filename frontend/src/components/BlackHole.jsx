
// import { useEffect, useRef } from "react";
// import * as THREE from "three";

// export default function BlackHole() {
//   const mountRef = useRef(null);

//   useEffect(() => {
//     const container = mountRef.current;
//     if (!container) return;

//     let animationId;
//     let isDisposed = false;

//     const scene = new THREE.Scene();

//     const camera = new THREE.PerspectiveCamera(
//       50,
//       1,
//       0.1,
//       100
//     );

//     camera.position.set(0, 0, 12);

//     const renderer = new THREE.WebGLRenderer({
//       alpha: true,
//       antialias: true,
//       powerPreference: "low-power",
//     });

//     renderer.setPixelRatio(
//       Math.min(window.devicePixelRatio || 1, 1.5)
//     );

//     renderer.setSize(
//       container.clientWidth || window.innerWidth,
//       container.clientHeight || window.innerHeight
//     );

//     renderer.setClearColor(0x000000, 0);

//     container.appendChild(renderer.domElement);

//     const universe = new THREE.Group();
//     scene.add(universe);

//     // Position black hole on the right side.
//     const isMobile = window.innerWidth < 768;
//     universe.position.set(isMobile ? 0.3 : 2.5, 0, 0);

//     // --------------------------------
//     // BLACK HOLE
//     // --------------------------------

//     const blackHoleGeometry = new THREE.SphereGeometry(
//       1.25,
//       64,
//       64
//     );

//     const blackHoleMaterial = new THREE.MeshBasicMaterial({
//       color: 0x000000,
//     });

//     const blackHole = new THREE.Mesh(
//       blackHoleGeometry,
//       blackHoleMaterial
//     );

//     universe.add(blackHole);

//     // --------------------------------
//     // PHOTON RING
//     // --------------------------------

//     const photonRingGeometry = new THREE.TorusGeometry(
//       1.35,
//       0.045,
//       16,
//       120
//     );

//     const photonRingMaterial = new THREE.MeshBasicMaterial({
//       color: 0xffd59a,
//       transparent: true,
//       opacity: 0.95,
//     });

//     const photonRing = new THREE.Mesh(
//       photonRingGeometry,
//       photonRingMaterial
//     );

//     universe.add(photonRing);

//     // --------------------------------
//     // ACCRETION DISK
//     // --------------------------------

//     const diskGeometry = new THREE.RingGeometry(
//       1.5,
//       3.6,
//       180,
//       2
//     );

//     const diskMaterial = new THREE.ShaderMaterial({
//       transparent: true,
//       side: THREE.DoubleSide,
//       depthWrite: false,
//       uniforms: {
//         uTime: { value: 0 },
//       },

//       vertexShader: `
//         varying vec3 vPosition;

//         void main() {
//           vPosition = position;

//           gl_Position =
//             projectionMatrix *
//             modelViewMatrix *
//             vec4(position, 1.0);
//         }
//       `,

//       fragmentShader: `
//         uniform float uTime;
//         varying vec3 vPosition;

//         void main() {
//           float radius = length(vPosition.xy);
//           float angle = atan(vPosition.y, vPosition.x);

//           float wave =
//             sin(angle * 20.0 - uTime * 2.0) * 0.5 + 0.5;

//           float innerGlow =
//             1.0 - smoothstep(1.5, 3.6, radius);

//           float outerFade =
//             1.0 - smoothstep(2.8, 3.6, radius);

//           vec3 gold = vec3(1.0, 0.38, 0.06);
//           vec3 orange = vec3(1.0, 0.65, 0.2);
//           vec3 white = vec3(1.0, 0.92, 0.72);

//           vec3 color = mix(gold, white, wave * 0.7);
//           color = mix(color, orange, 0.25);

//           float alpha =
//             (0.15 + wave * 0.55) *
//             innerGlow *
//             outerFade;

//           gl_FragColor = vec4(color, alpha);
//         }
//       `,
//     });

//     const disk = new THREE.Mesh(
//       diskGeometry,
//       diskMaterial
//     );

//     disk.rotation.x = -0.22;
//     universe.add(disk);

//     // --------------------------------
//     // ORBITING PARTICLES / IDEAS
//     // --------------------------------

//     const particleCount = 700;

//     const particlePositions = new Float32Array(
//       particleCount * 3
//     );

//     const particleColors = new Float32Array(
//       particleCount * 3
//     );

//     const particleData = [];

//     for (let i = 0; i < particleCount; i++) {
//       const angle = Math.random() * Math.PI * 2;
//       const radius = 2.1 + Math.random() * 4.5;
//       const height = (Math.random() - 0.5) * 1.5;

//       particleData.push({
//         angle,
//         radius,
//         height,
//         speed: 0.0004 + Math.random() * 0.001,
//       });

//       particlePositions[i * 3] =
//         Math.cos(angle) * radius;

//       particlePositions[i * 3 + 1] =
//         Math.sin(angle) * radius * 0.45 + height;

//       particlePositions[i * 3 + 2] =
//         (Math.random() - 0.5) * 1.5;

//       const gold = Math.random() > 0.5;

//       particleColors[i * 3] = gold ? 1 : 0.35;
//       particleColors[i * 3 + 1] = gold ? 0.7 : 0.55;
//       particleColors[i * 3 + 2] = gold ? 0.3 : 1;
//     }

//     const particleGeometry = new THREE.BufferGeometry();

//     particleGeometry.setAttribute(
//       "position",
//       new THREE.BufferAttribute(particlePositions, 3)
//     );

//     particleGeometry.setAttribute(
//       "color",
//       new THREE.BufferAttribute(particleColors, 3)
//     );

//     const particles = new THREE.Points(
//       particleGeometry,
//       new THREE.PointsMaterial({
//         size: 0.045,
//         vertexColors: true,
//         transparent: true,
//         opacity: 0.9,
//         sizeAttenuation: true,
//         depthWrite: false,
//       })
//     );

//     universe.add(particles);

//     // --------------------------------
//     // BACKGROUND STARS
//     // --------------------------------

//     const starCount = 1000;

//     const starPositions = new Float32Array(
//       starCount * 3
//     );

//     for (let i = 0; i < starCount; i++) {
//       starPositions[i * 3] =
//         (Math.random() - 0.5) * 35;

//       starPositions[i * 3 + 1] =
//         (Math.random() - 0.5) * 20;

//       starPositions[i * 3 + 2] =
//         -Math.random() * 15;
//     }

//     const starGeometry = new THREE.BufferGeometry();

//     starGeometry.setAttribute(
//       "position",
//       new THREE.BufferAttribute(starPositions, 3)
//     );

//     const stars = new THREE.Points(
//       starGeometry,
//       new THREE.PointsMaterial({
//         color: 0xaaaaff,
//         size: 0.035,
//         transparent: true,
//         opacity: 0.8,
//       })
//     );

//     scene.add(stars);

//     // --------------------------------
//     // AMBIENT LIGHT
//     // --------------------------------

//     const glowGeometry = new THREE.SphereGeometry(
//       3.8,
//       32,
//       32
//     );

//     const glowMaterial = new THREE.MeshBasicMaterial({
//       color: 0x6d28d9,
//       transparent: true,
//       opacity: 0.045,
//       side: THREE.BackSide,
//       depthWrite: false,
//     });

//     const glow = new THREE.Mesh(
//       glowGeometry,
//       glowMaterial
//     );

//     universe.add(glow);

//     // --------------------------------
//     // MOUSE INTERACTION
//     // --------------------------------

//     let mouseX = 0;
//     let mouseY = 0;

//     const handleMouseMove = (event) => {
//       mouseX = (event.clientX / window.innerWidth - 0.5) * 0.5;
//       mouseY = (event.clientY / window.innerHeight - 0.5) * 0.5;
//     };

//     window.addEventListener("mousemove", handleMouseMove);

//     // --------------------------------
//     // RESIZE
//     // --------------------------------

//     const resize = () => {
//       if (isDisposed) return;

//       const width = container.clientWidth;
//       const height = container.clientHeight;

//       if (!width || !height) return;

//       camera.aspect = width / height;
//       camera.updateProjectionMatrix();

//       renderer.setSize(width, height);

//       universe.position.x =
//         width < 768 ? 0.3 : 2.5;
//     };

//     const resizeObserver = new ResizeObserver(resize);
//     resizeObserver.observe(container);

//     resize();

//     // --------------------------------
//     // ANIMATION
//     // --------------------------------

//     const clock = new THREE.Clock();

//     const animate = () => {
//       if (isDisposed) return;

//       animationId = requestAnimationFrame(animate);

//       const elapsed = clock.getElapsedTime();

//       diskMaterial.uniforms.uTime.value = elapsed;

//       disk.rotation.z += 0.0015;
//       photonRing.rotation.z -= 0.001;
//       particles.rotation.z += 0.0005;
//       stars.rotation.y += 0.00003;

//       universe.rotation.y +=
//         (mouseX * 0.15 - universe.rotation.y) * 0.025;

//       universe.rotation.x +=
//         (-mouseY * 0.1 - universe.rotation.x) * 0.025;

//       // Animate individual idea particles.
//       const positions =
//         particleGeometry.attributes.position.array;

//       for (let i = 0; i < particleCount; i++) {
//         const particle = particleData[i];

//         particle.angle += particle.speed;

//         positions[i * 3] =
//           Math.cos(particle.angle) * particle.radius;

//         positions[i * 3 + 1] =
//           Math.sin(particle.angle) *
//             particle.radius *
//             0.45 +
//           particle.height;
//       }

//       particleGeometry.attributes.position.needsUpdate = true;

//       renderer.render(scene, camera);
//     };

//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     );

//     let animationPaused = false;

//     const startAnimation = () => {
//       if (animationId) cancelAnimationFrame(animationId);
//       animate();
//     };

//     const handleVisibility = () => {
//       if (document.hidden) {
//         cancelAnimationFrame(animationId);
//         animationPaused = true;
//       } else if (animationPaused) {
//         animationPaused = false;
//         startAnimation();
//       }
//     };

//     document.addEventListener(
//       "visibilitychange",
//       handleVisibility
//     );

//     if (!prefersReducedMotion.matches) {
//       startAnimation();
//     } else {
//       renderer.render(scene, camera);
//     }

//     // --------------------------------
//     // CLEANUP
//     // --------------------------------

//     return () => {
//       isDisposed = true;

//       cancelAnimationFrame(animationId);

//       resizeObserver.disconnect();

//       window.removeEventListener(
//         "mousemove",
//         handleMouseMove
//       );

//       document.removeEventListener(
//         "visibilitychange",
//         handleVisibility
//       );

//       scene.traverse((object) => {
//         if (object.geometry) {
//           object.geometry.dispose();
//         }

//         if (object.material) {
//           const materials = Array.isArray(object.material)
//             ? object.material
//             : [object.material];

//           materials.forEach((material) => material.dispose());
//         }
//       });

//       renderer.dispose();

//       if (renderer.domElement.parentNode === container) {
//         container.removeChild(renderer.domElement);
//       }
//     };
//   }, []);

//   return (
//     <div
//       ref={mountRef}
//       className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
//       aria-hidden="true"
//     />
//   );
// }
