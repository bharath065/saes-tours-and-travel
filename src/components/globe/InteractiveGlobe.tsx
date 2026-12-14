import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import {
  ArrowRight,
  Compass,
  Globe2,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MOCK_DESTINATIONS } from '@/services/mock/destinations';
import type { Destination } from '@/types';
import { Button } from '@/components/ui/Button';
import { SafeImage } from '@/components/ui/Feedback';
import { Badge } from '@/components/ui/Badge';

const GLOBE_SLUGS = [
  'kerala',
  'ladakh',
  'japan',
  'bali',
  'switzerland',
  'france',
  'dubai',
  'kenya',
  'united-states',
  'peru',
  'australia',
  'new-zealand',
];

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Simplified continental polygons [lng, lat] for crisp stylized luxury cartography
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [[-168,65],[-140,70],[-95,72],[-78,63],[-56,52],[-67,44],[-81,25],[-88,21],[-97,26],[-105,20],[-117,32],[-125,48],[-152,60]],
  // South America
  [[-79,9],[-62,10],[-50,0],[-35,-6],[-39,-18],[-48,-28],[-65,-42],[-69,-55],[-75,-46],[-71,-18],[-81,-4]],
  // Europe
  [[-9,37],[-9,43],[-3,48],[2,51],[8,54],[6,60],[16,69],[30,70],[42,66],[40,46],[28,41],[22,38],[14,40],[4,43],[-5,36]],
  // Africa
  [[-17,15],[-6,35],[10,37],[32,31],[43,12],[51,12],[41,-2],[40,-14],[33,-26],[20,-35],[14,-22],[9,-4],[3,6],[-8,5],[-16,12]],
  // Asia + India
  [[28,42],[44,41],[60,55],[85,72],[135,70],[168,65],[155,52],[142,45],[129,35],[122,31],[109,20],[103,2],[98,16],[90,22],[80,8],[77,8],[72,20],[67,25],[56,26],[45,14],[35,31]],
  // Japan
  [[130,31],[136,35],[141,41],[145,44],[140,36],[132,33]],
  // Indonesia / SE Asia islands
  [[96,5],[105,-5],[118,-8],[115,-2],[105,0]],
  // Australia
  [[114,-22],[130,-12],[142,-11],[153,-26],[149,-37],[138,-35],[122,-34],[114,-28]],
  // New Zealand
  [[173,-35],[178,-38],[172,-44],[167,-46],[171,-41]],
  // UK
  [[-6,50],[1,51],[-2,58],[-6,57]],
  // Madagascar
  [[44,-25],[50,-15],[49,-23]],
];

function createProceduralEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Deep ocean gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#07121A');
  grad.addColorStop(0.5, '#0B1822');
  grad.addColorStop(1, '#071016');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle graticule grid
  ctx.strokeStyle = 'rgba(230, 182, 79, 0.08)';
  ctx.lineWidth = 1;
  for (let lng = -150; lng <= 180; lng += 30) {
    const x = ((lng + 180) / 360) * 1024;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * 512;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Draw continents
  CONTINENT_POLYGONS.forEach((poly) => {
    ctx.beginPath();
    poly.forEach(([lng, lat], idx) => {
      const x = ((lng + 180) / 360) * 1024;
      const y = ((90 - lat) / 180) * 512;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = '#172C38';
    ctx.fill();
    ctx.strokeStyle = 'rgba(230, 182, 79, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  });

  // Subtle decorative coastal dot matrix texture
  ctx.fillStyle = 'rgba(244, 242, 236, 0.04)';
  for (let i = 0; i < 650; i++) {
    const x = (i * 173) % 1024;
    const y = (i * 97) % 512;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const InteractiveGlobe: React.FC = () => {
  const destinations = useMemo(
    () => MOCK_DESTINATIONS.filter((d) => GLOBE_SLUGS.includes(d.slug)),
    [],
  );

  const [selectedDest, setSelectedDest] = useState<Destination>(destinations[0]);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglSupported] = useState(() => (typeof window !== 'undefined' ? isWebGLAvailable() : false));
  const [zoomLevel, setZoomLevel] = useState(1);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const zoomRef = useRef(zoomLevel);
  const targetRotationRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    zoomRef.current = zoomLevel;
  }, [zoomLevel]);

  const focusDestination = (dest: Destination) => {
    setSelectedDest(dest);
    const [lat, lng] = dest.coordinates;
    targetRotationRef.current = {
      x: THREE.MathUtils.degToRad(lat * 0.65),
      y: THREE.MathUtils.degToRad(-lng - 90),
    };
  };

  useEffect(() => {
    if (!webglSupported || !mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 3.15;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    // Initial focus facing India (~78° E, 20° N)
    globeGroup.rotation.y = THREE.MathUtils.degToRad(-168);
    globeGroup.rotation.x = THREE.MathUtils.degToRad(14);
    scene.add(globeGroup);

    // Lighting
    scene.add(new THREE.AmbientLight(0xf4f2ec, 0.9));
    const keyLight = new THREE.DirectionalLight(0xffe6b0, 1.3);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Earth sphere
    const earthTex = createProceduralEarthTexture();
    const earthGeo = new THREE.SphereGeometry(1, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthTex,
      specular: new THREE.Color(0x2a4654),
      shininess: 18,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // Subtle atmospheric cloud/grid halo
    const cloudGeo = new THREE.SphereGeometry(1.028, 48, 48);
    const cloudMat = new THREE.MeshBasicMaterial({
      color: 0xe6b64f,
      wireframe: true,
      transparent: true,
      opacity: 0.045,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    globeGroup.add(cloudMesh);

    // Atmospheric rim glow shader
    const atmosGeo = new THREE.SphereGeometry(1.12, 48, 48);
    const atmosMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(0.90, 0.71, 0.31, 0.65) * intensity;
        }
      `,
    });
    scene.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Destination markers
    const markerMeshes: THREE.Mesh[] = [];
    const markerGroup = new THREE.Group();
    globeGroup.add(markerGroup);

    destinations.forEach((dest) => {
      const pos = latLngToVector3(dest.coordinates[0], dest.coordinates[1], 1.018);
      const markerGeo = new THREE.SphereGeometry(0.024, 16, 16);
      const markerMat = new THREE.MeshBasicMaterial({
        color: dest.slug === selectedDest.slug ? 0xffffff : 0xe6b64f,
      });
      const marker = new THREE.Mesh(markerGeo, markerMat);
      marker.position.copy(pos);
      marker.userData = { slug: dest.slug };
      markerGroup.add(marker);
      markerMeshes.push(marker);

      // Pulse ring around marker
      const ringGeo = new THREE.RingGeometry(0.032, 0.044, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xe6b64f,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos.clone().multiplyScalar(1.003));
      ring.lookAt(pos.clone().multiplyScalar(2));
      markerGroup.add(ring);
    });

    // Animated curved flight arcs from Chennai/India hub to global destinations
    const hub = latLngToVector3(13.08, 80.27, 1.01);
    const travellers: Array<{ curve: THREE.QuadraticBezierCurve3; dot: THREE.Mesh; offset: number }> = [];

    ['switzerland', 'japan', 'bali', 'dubai', 'kenya', 'australia', 'united-states'].forEach(
      (slug, idx) => {
        const dest = destinations.find((d) => d.slug === slug);
        if (!dest) return;
        const end = latLngToVector3(dest.coordinates[0], dest.coordinates[1], 1.01);
        const mid = hub.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.36);
        const curve = new THREE.QuadraticBezierCurve3(hub, mid, end);
        const pts = curve.getPoints(48);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const arcMat = new THREE.LineBasicMaterial({
          color: idx % 2 === 0 ? 0xe6b64f : 0xf4f2ec,
          transparent: true,
          opacity: 0.42,
        });
        globeGroup.add(new THREE.Line(arcGeo, arcMat));

        const dotGeo = new THREE.SphereGeometry(0.013, 10, 10);
        const dotMat = new THREE.MeshBasicMaterial({ color: 0xf4f2ec });
        const dot = new THREE.Mesh(dotGeo, dotMat);
        globeGroup.add(dot);
        travellers.push({ curve, dot, offset: idx * 0.17 });
      },
    );

    // Drag & raycast interaction
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let prevPointer = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      targetRotationRef.current = null;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      prevPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        globeGroup.rotation.y += dx * 0.006;
        globeGroup.rotation.x = THREE.MathUtils.clamp(
          globeGroup.rotation.x + dy * 0.005,
          -1.1,
          1.1,
        );
        prevPointer = { x: e.clientX, y: e.clientY };
        return;
      }

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(markerMeshes, false);
      if (hits.length > 0) {
        const slug = hits[0].object.userData.slug as string;
        setHoveredSlug(slug);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        setHoveredSlug(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      isDragging = false;
      if (moved < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(markerMeshes, false);
        if (hits.length > 0) {
          const slug = hits[0].object.userData.slug as string;
          const match = destinations.find((d) => d.slug === slug);
          if (match) setSelectedDest(match);
        }
      }
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (targetRotationRef.current) {
        globeGroup.rotation.x += (targetRotationRef.current.x - globeGroup.rotation.x) * 0.08;
        globeGroup.rotation.y += (targetRotationRef.current.y - globeGroup.rotation.y) * 0.08;
        if (
          Math.abs(targetRotationRef.current.x - globeGroup.rotation.x) < 0.01 &&
          Math.abs(targetRotationRef.current.y - globeGroup.rotation.y) < 0.01
        ) {
          targetRotationRef.current = null;
        }
      } else if (autoRotateRef.current && !isDragging) {
        globeGroup.rotation.y += 0.0018;
      }

      cloudMesh.rotation.y += 0.0005;

      // Smooth zoom interpolation
      const targetZ = 3.15 / zoomRef.current;
      camera.position.z += (targetZ - camera.position.z) * 0.1;

      // Move flight arc light pulses
      travellers.forEach((tr) => {
        const t = (elapsed * 0.16 + tr.offset) % 1;
        tr.dot.position.copy(tr.curve.getPoint(t));
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      earthTex.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      renderer.dispose();
    };
  }, [webglSupported, destinations]);

  const handleReset = () => {
    setZoomLevel(1);
    setAutoRotate(true);
    focusDestination(destinations[0]);
  };

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      {/* Left: 3D Canvas or Graceful Fallback */}
      <div className="relative lg:col-span-7">
        <div className="relative h-[400px] sm:h-[480px] w-full overflow-hidden rounded-3xl border border-ivory/10 bg-gradient-to-b from-midnight via-obsidian to-ocean shadow-cinema">
          {webglSupported ? (
            <div ref={mountRef} className="h-full w-full" aria-label="Interactive 3D travel globe" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-gold/40 bg-deep-teal/50 shadow-gold-glow">
                <Globe2 className="h-20 w-20 text-gold" />
              </div>
              <p className="mt-4 font-display text-xl uppercase text-ivory">
                Interactive Global Route Explorer
              </p>
              <p className="mt-1 max-w-sm text-xs text-muted-grey">
                Select any destination marker below to inspect SAES international routes and curated packages.
              </p>
            </div>
          )}

          {/* Top-left hint pill */}
          <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-ivory/15 bg-obsidian/70 px-3 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
            <span className="font-tech text-[10px] text-ivory/90">
              {hoveredSlug
                ? `Marker: ${destinations.find((d) => d.slug === hoveredSlug)?.name}`
                : 'Drag to rotate • Click gold markers'}
            </span>
          </div>

          {/* Bottom-left Globe Controls */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              aria-label={autoRotate ? 'Pause globe rotation' : 'Resume globe rotation'}
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-obsidian/80 px-3 py-1.5 text-xs text-ivory backdrop-blur-md transition hover:border-gold hover:text-gold"
            >
              {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoRotate ? 'Auto-Rotate' : 'Paused'}</span>
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in globe"
              className="rounded-full border border-ivory/15 bg-obsidian/80 p-2 text-ivory backdrop-blur-md transition hover:border-gold hover:text-gold"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.8, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out globe"
              className="rounded-full border border-ivory/15 bg-obsidian/80 p-2 text-ivory backdrop-blur-md transition hover:border-gold hover:text-gold"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset globe view"
              className="rounded-full border border-ivory/15 bg-obsidian/80 p-2 text-ivory backdrop-blur-md transition hover:border-gold hover:text-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Continent / Marker quick selector */}
        <div className="mt-4 flex flex-wrap gap-2">
          {destinations.map((dest) => {
            const active = dest.slug === selectedDest.slug;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => focusDestination(dest)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition ${
                  active
                    ? 'bg-gold text-obsidian font-semibold'
                    : 'border border-ivory/15 bg-cinema-card/70 text-slate-mist hover:border-gold/50 hover:text-ivory'
                }`}
              >
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>{dest.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Selected Destination Info Panel */}
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-3xl border border-ivory/12 bg-cinema-card shadow-cinema">
          <div className="relative h-60 w-full overflow-hidden">
            <SafeImage
              src={selectedDest.heroImage}
              alt={`${selectedDest.name}, ${selectedDest.country}`}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cinema-card via-cinema-card/20 to-transparent" />
            <div className="absolute left-5 top-5">
              <Badge variant="gold">{selectedDest.continent}</Badge>
            </div>
            <div className="absolute bottom-4 left-5 right-5">
              <p className="font-tech text-[10px] text-gold">{selectedDest.country}</p>
              <h3 className="font-display text-3xl uppercase tracking-wide text-ivory">
                {selectedDest.name}
              </h3>
            </div>
          </div>

          <div className="space-y-5 p-6">
            <p className="text-sm leading-relaxed text-slate-mist">{selectedDest.description}</p>

            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-ivory/10 bg-midnight/70 p-4 text-xs">
              <div>
                <span className="block font-tech text-[10px] text-muted-grey">Best Season</span>
                <span className="mt-1 block font-medium text-ivory">{selectedDest.bestTime}</span>
              </div>
              <div>
                <span className="block font-tech text-[10px] text-muted-grey">Curated Packages</span>
                <span className="mt-1 block font-medium text-gold">
                  {selectedDest.packageCount} Sample Tours
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link to={`/destinations/${selectedDest.slug}`} className="flex-1">
                <Button className="w-full" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                  Explore Destination
                </Button>
              </Link>
              <Link to={`/enquiry?destination=${encodeURIComponent(selectedDest.name)}`}>
                <Button variant="outline" icon={<Compass className="h-4 w-4" />}>
                  Plan Trip
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
