'use client';

import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
} from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { ContactShadows, OrbitControls, PerspectiveCamera, RoundedBox } from '@react-three/drei';

export type LaptopBrandId = 'apple' | 'thinkpad' | 'rog' | 'hp';

/** Real-market factory colorway for a laptop model. */
export interface LaptopColorway {
  id: string;
  name: string;
  /** CSS background used by the customizer swatch. */
  swatch: string;
  shellColor: string;
  deckColor: string;
  keyColor: string;
  logoColor: string;
  ledColor: string;
  metalness: number;
  roughness: number;
  /** ThinkPad carbon-fiber weave finish. */
  weave?: boolean;
}

export interface LaptopBrandConfig {
  id: LaptopBrandId;
  name: string;
  tagline: string;
  bezelColor: string;
  colorways: LaptopColorway[];
}

export const LAPTOP_BRANDS: Record<LaptopBrandId, LaptopBrandConfig> = {
  apple: {
    id: 'apple',
    name: 'Macbook Pro',
    tagline: 'M-series · Unibody Slab',
    bezelColor: '#0c0d10',
    colorways: [
      {
        id: 'space-black',
        name: 'Space Black',
        swatch: '#3c3f46',
        shellColor: '#3c3f46',
        deckColor: '#43474f',
        keyColor: '#1f2229',
        logoColor: '#e2e4e9',
        ledColor: '#f5f5f7',
        metalness: 0.68,
        roughness: 0.28,
      },
      {
        id: 'space-gray',
        name: 'Space Gray',
        swatch: '#7c8087',
        shellColor: '#7c8087',
        deckColor: '#74787f',
        keyColor: '#1d2026',
        logoColor: '#f1f3f6',
        ledColor: '#f5f5f7',
        metalness: 0.74,
        roughness: 0.26,
      },
      {
        id: 'silver',
        name: 'Silver',
        swatch: '#e3e4e6',
        shellColor: '#e3e4e6',
        deckColor: '#dcdde0',
        keyColor: '#1d2026',
        logoColor: '#5c616b',
        ledColor: '#f5f5f7',
        metalness: 0.78,
        roughness: 0.22,
      },
      {
        id: 'midnight',
        name: 'Midnight',
        swatch: '#2f3b4e',
        shellColor: '#2f3b4e',
        deckColor: '#354257',
        keyColor: '#1b222e',
        logoColor: '#dce3ee',
        ledColor: '#f5f5f7',
        metalness: 0.66,
        roughness: 0.28,
      },
      {
        id: 'starlight',
        name: 'Starlight',
        swatch: '#e6dfd3',
        shellColor: '#e6dfd3',
        deckColor: '#ded7ca',
        keyColor: '#1f2229',
        logoColor: '#787168',
        ledColor: '#f5f5f7',
        metalness: 0.74,
        roughness: 0.24,
      },
      {
        id: 'sky-blue',
        name: 'Sky Blue',
        swatch: '#bfd4e6',
        shellColor: '#bfd4e6',
        deckColor: '#b5cbe0',
        keyColor: '#1f2229',
        logoColor: '#4b5c6e',
        ledColor: '#f5f5f7',
        metalness: 0.74,
        roughness: 0.24,
      },
    ],
  },
  thinkpad: {
    id: 'thinkpad',
    name: 'Thinkpad P1',
    tagline: 'Gen 7 · Satin Workstation',
    bezelColor: '#121418',
    colorways: [
      {
        id: 'black-weave',
        name: 'Carbon Satin Black',
        swatch:
          'repeating-linear-gradient(45deg, #353840 0 3px, #454952 3px 6px)',
        shellColor: '#373a42',
        deckColor: '#3e424b',
        keyColor: '#22252c',
        logoColor: '#e4e4e7',
        ledColor: '#f4f4f5',
        metalness: 0.46,
        roughness: 0.34,
        weave: true,
      },
      {
        id: 'black-satin',
        name: 'Graphite Metallic',
        swatch: '#464a54',
        shellColor: '#464a54',
        deckColor: '#4c515c',
        keyColor: '#242830',
        logoColor: '#f1f5f9',
        ledColor: '#f4f4f5',
        metalness: 0.54,
        roughness: 0.28,
      },
      {
        id: 'storm-silver',
        name: 'Storm Silver',
        swatch: '#c4cad4',
        shellColor: '#c4cad4',
        deckColor: '#bcc3ce',
        keyColor: '#232730',
        logoColor: '#1f232b',
        ledColor: '#f8fafc',
        metalness: 0.74,
        roughness: 0.24,
      },
    ],
  },
  rog: {
    id: 'rog',
    name: 'Asus Zephyrus',
    tagline: 'ROG · Light Blue LED & Slash',
    bezelColor: '#0e1015',
    colorways: [
      {
        id: 'eclipse-gray',
        name: 'Eclipse Gray',
        swatch: '#464b55',
        shellColor: '#464b55',
        deckColor: '#4d535e',
        keyColor: '#252932',
        logoColor: '#7dd3fc',
        ledColor: '#7dd3fc',
        metalness: 0.64,
        roughness: 0.3,
      },
      {
        id: 'platinum-white',
        name: 'Platinum White',
        swatch: '#e7e7e4',
        shellColor: '#e7e7e4',
        deckColor: '#deded9',
        keyColor: '#ececea',
        logoColor: '#7dd3fc',
        ledColor: '#7dd3fc',
        metalness: 0.62,
        roughness: 0.28,
      },
    ],
  },
  hp: {
    id: 'hp',
    name: 'HP OmniBook',
    tagline: 'Ultra 14 · AI PC',
    bezelColor: '#101318',
    colorways: [
      {
        id: 'atmospheric-blue',
        name: 'Atmospheric Blue',
        swatch: '#2b425b',
        shellColor: '#2b425b',
        deckColor: '#334d68',
        keyColor: '#1e2e40',
        logoColor: '#e2e8f0',
        ledColor: '#e0f2fe',
        metalness: 0.68,
        roughness: 0.28,
      },
      {
        id: 'glacier-silver',
        name: 'Glacier Silver',
        swatch: '#d6dbe2',
        shellColor: '#d6dbe2',
        deckColor: '#cdd3dc',
        keyColor: '#262b34',
        logoColor: '#181b22',
        ledColor: '#f8fafc',
        metalness: 0.76,
        roughness: 0.24,
      },
      {
        id: 'meteor-black',
        name: 'Meteor Black',
        swatch: '#3d414a',
        shellColor: '#3d414a',
        deckColor: '#454a54',
        keyColor: '#232730',
        logoColor: '#1d4ed8',
        ledColor: '#f8fafc',
        metalness: 0.64,
        roughness: 0.3,
      },
    ],
  },
};

export function getLaptopColorway(
  brand: LaptopBrandId,
  colorwayId?: string | null,
): LaptopColorway {
  const { colorways } = LAPTOP_BRANDS[brand];
  return colorways.find((c) => c.id === colorwayId) ?? colorways[0];
}

/**
 * Default hardcoded wallpaper.
 * Replace `DEFAULT_WALLPAPER_URL` or pass `wallpaperUrl` prop later to load an S3 image.
 */
export const DEFAULT_WALLPAPER_URL = '';

export interface Laptop3DProps {
  brand: LaptopBrandId;
  colorwayId?: string | null;
  wallpaperUrl?: string;
  isLidOpen: boolean;
  lidDragAngle?: number | null;
  isCameraLocked?: boolean;
  isScreenOn: boolean;
  isDialogOpen: boolean;
  isActive?: boolean;
  prefersReducedMotion?: boolean;
  onToggleLid: () => void;
  onTogglePower: () => void;
  onScreenWallpaperClick: () => void;
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a grim-storybook desktop wallpaper texture on an offscreen canvas.
 */
function createHardcodedWallpaperTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(1280, 800, (ctx) => {
    const sky = ctx.createLinearGradient(0, 0, 0, 800);
    sky.addColorStop(0, '#0b090f');
    sky.addColorStop(0.55, '#1a131f');
    sky.addColorStop(1, '#2c1a24');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1280, 800);

    // Pale antique-bone moon with soft crimson-amber halo
    const moonGrad = ctx.createRadialGradient(890, 260, 24, 890, 260, 250);
    moonGrad.addColorStop(0, 'rgba(239, 230, 213, 0.92)');
    moonGrad.addColorStop(0.32, 'rgba(180, 74, 74, 0.35)');
    moonGrad.addColorStop(0.68, 'rgba(219, 176, 103, 0.12)');
    moonGrad.addColorStop(1, 'rgba(11, 9, 15, 0)');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(890, 260, 250, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#efe6d5';
    ctx.beginPath();
    ctx.arc(890, 260, 62, 0, Math.PI * 2);
    ctx.fill();

    // Subtle stars
    ctx.fillStyle = 'rgba(239, 230, 213, 0.45)';
    const starCoords = [
      [140, 120],
      [290, 185],
      [430, 105],
      [605, 160],
      [715, 95],
      [1080, 135],
      [1155, 215],
      [215, 275],
    ];
    for (const [sx, sy] of starCoords) {
      ctx.beginPath();
      ctx.arc(sx, sy, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant ridge & cathedral spire silhouettes
    ctx.fillStyle = '#151019';
    ctx.beginPath();
    ctx.moveTo(0, 585);
    ctx.lineTo(180, 465);
    ctx.lineTo(220, 485);
    ctx.lineTo(250, 355); // spire 1
    ctx.lineTo(280, 485);
    ctx.lineTo(440, 535);
    ctx.lineTo(660, 420);
    ctx.lineTo(745, 455);
    ctx.lineTo(772, 330); // tall cathedral spire
    ctx.lineTo(800, 460);
    ctx.lineTo(990, 515);
    ctx.lineTo(1140, 435);
    ctx.lineTo(1280, 495);
    ctx.lineTo(1280, 800);
    ctx.lineTo(0, 800);
    ctx.closePath();
    ctx.fill();

    // Foreground dark forest / ridge
    ctx.fillStyle = '#0d0a10';
    ctx.beginPath();
    ctx.moveTo(0, 645);
    ctx.lineTo(160, 565);
    ctx.lineTo(310, 610);
    ctx.lineTo(520, 540);
    ctx.lineTo(710, 615);
    ctx.lineTo(940, 530);
    ctx.lineTo(1140, 595);
    ctx.lineTo(1280, 550);
    ctx.lineTo(1280, 800);
    ctx.lineTo(0, 800);
    ctx.closePath();
    ctx.fill();

    // Top bar
    ctx.fillStyle = 'rgba(13, 11, 15, 0.84)';
    ctx.fillRect(0, 0, 1280, 46);
    ctx.strokeStyle = '#3c332d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 46);
    ctx.lineTo(1280, 46);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#efe6d5';
    ctx.font = '600 18px Georgia, serif';
    ctx.fillText('WORKSTATION', 28, 30);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#b9ad99';
    ctx.font = '500 16px system-ui, -apple-system, sans-serif';
    ctx.fillText('Click screen for commands', 1252, 30);

    // Lower double-bordered etched RPG prompt box
    const badgeW = 480;
    const badgeH = 82;
    const badgeX = (1280 - badgeW) / 2;
    const badgeY = 632;

    ctx.fillStyle = '#19151d';
    ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
    ctx.strokeStyle = '#8f7e67';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);
    ctx.strokeStyle = '#3c332d';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(badgeX + 6, badgeY + 6, badgeW - 12, badgeH - 12);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#efe6d5';
    ctx.font = '600 22px Georgia, serif';
    ctx.fillText('Click screen to open commands', 640, 668);
    ctx.fillStyle = '#dbb067';
    ctx.font = '500 15px Georgia, serif';
    ctx.fillText('About · Projects · Journal · Contact', 640, 696);
  });
}

/** Subtle grayscale carbon-fiber twill weave, multiplied over the shell color. */
function createCarbonWeaveTexture(): THREE.CanvasTexture {
  const texture = makeCanvasTexture(64, 64, (ctx) => {
    ctx.fillStyle = '#e2e2e2';
    ctx.fillRect(0, 0, 64, 64);
    for (let y = 0; y < 64; y += 8) {
      for (let x = 0; x < 64; x += 8) {
        const horizontal = ((x + y) / 8) % 2 === 0;
        const grad = horizontal
          ? ctx.createLinearGradient(x, y, x, y + 8)
          : ctx.createLinearGradient(x, y, x + 8, y);
        grad.addColorStop(0, '#c8c8c8');
        grad.addColorStop(0.5, '#ffffff');
        grad.addColorStop(1, '#c8c8c8');
        ctx.fillStyle = grad;
        ctx.fillRect(x + 0.5, y + 0.5, 7, 7);
      }
    }
  });
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(10, 10);
  return texture;
}

/**
 * Declarative responsive camera & OrbitControls rig.
 * Smoothly centers the laptop and locks 360° orbit when `isCameraLocked` is enabled.
 */
const ResponsiveCameraRig = React.memo(function ResponsiveCameraRig({
  isCameraLocked = false,
  prefersReducedMotion = false,
}: {
  isCameraLocked?: boolean;
  prefersReducedMotion?: boolean;
}) {
  const size = useThree((state) => state.size);
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const targetPosVec = useMemo(() => new THREE.Vector3(), []);
  const originVec = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  const aspect = size.width / Math.max(1, size.height);
  const tier =
    size.width < 520
      ? 'sm'
      : size.width < 900 || aspect < 1.05
        ? 'md'
        : 'lg';

  const cameraProps = useMemo<{
    position: [number, number, number];
    fov: number;
  }>(() => {
    if (tier === 'sm') return { position: [0, 2.0, 6.9], fov: 38 };
    if (tier === 'md') return { position: [0, 1.8, 6.1], fov: 36 };
    return { position: [0, 1.55, 5.4], fov: 34 };
  }, [tier]);

  useFrame((state, delta) => {
    if (!isCameraLocked) return;
    const dt = Math.min(delta, 0.05);
    const alpha = prefersReducedMotion ? 1 : 1 - Math.exp(-5.5 * dt);
    targetPosVec.set(
      cameraProps.position[0],
      cameraProps.position[1],
      cameraProps.position[2],
    );
    state.camera.position.lerp(targetPosVec, alpha);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(originVec, alpha);
      controlsRef.current.update();
    } else {
      state.camera.lookAt(0, 0, 0);
    }
  });

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={cameraProps.position}
        fov={cameraProps.fov}
        near={0.1}
        far={100}
      />
      <OrbitControls
        ref={controlsRef}
        enabled={!isCameraLocked}
        enablePan={false}
        enableZoom={true}
        zoomSpeed={0.85}
        minDistance={2.6}
        maxDistance={11}
        enableDamping={true}
        dampingFactor={0.05}
        rotateSpeed={0.8}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 1.85}
      />
    </>
  );
});

/* ================================================================
   KEYBOARD LAYOUT (6 real rows: Fn / numbers / QWERTY / ASDF / ZXCV / bottom)
   ================================================================ */

interface KeySpec {
  x: number;
  z: number;
  w: number;
  d: number;
}

const KEY_UNIT = 0.14;
const KEY_GAP = 0.02;
const KEY_ROW_WIDTH = 15 * KEY_UNIT;

const KEY_ROWS: Array<{ z: number; d: number; units: number[] }> = [
  { z: -0.52, d: 0.065, units: Array(14).fill(15 / 14) },
  { z: -0.4, d: 0.1, units: [...Array(13).fill(1), 2] },
  { z: -0.28, d: 0.1, units: [1.5, ...Array(12).fill(1), 1.5] },
  { z: -0.16, d: 0.1, units: [1.75, ...Array(11).fill(1), 2.25] },
  { z: -0.04, d: 0.1, units: [2.25, ...Array(10).fill(1), 2.75] },
  { z: 0.08, d: 0.1, units: [1, 1, 1, 1.25, 5.5, 1.25, 1, 1, 1, 1] },
];

// TrackPoint sits at the junction of G / H / B
const TRACKPOINT_X = -KEY_ROW_WIDTH / 2 + 6.75 * KEY_UNIT;
const TRACKPOINT_Z = -0.1;

function buildKeyLayout(brand: LaptopBrandId): {
  keys: KeySpec[];
  wasdKeys: KeySpec[];
  specialKey: KeySpec | null;
} {
  const keys: KeySpec[] = [];
  const wasdKeys: KeySpec[] = [];
  let specialKey: KeySpec | null = null;
  const isThinkPad = brand === 'thinkpad';
  const isRog = brand === 'rog';

  KEY_ROWS.forEach((row, rIdx) => {
    let cursor = -KEY_ROW_WIDTH / 2;
    row.units.forEach((u, cIdx) => {
      const spec: KeySpec = {
        x: cursor + (u * KEY_UNIT) / 2,
        z: row.z,
        w: u * KEY_UNIT - KEY_GAP,
        d: row.d,
      };
      cursor += u * KEY_UNIT;

      // Physical lightly-red power switch at Fn-row top-right on every laptop model
      const isLastFnKey = rIdx === 0 && cIdx === row.units.length - 1;
      if (isLastFnKey) {
        specialKey = spec;
        return;
      }

      // Asus Zephyrus: separate W (row 2, col 2) and A, S, D (row 3, cols 1..3)
      const isWasdKey =
        isRog &&
        ((rIdx === 2 && cIdx === 2) ||
          (rIdx === 3 && (cIdx === 1 || cIdx === 2 || cIdx === 3)));
      if (isWasdKey) {
        wasdKeys.push(spec);
        return;
      }

      // ThinkPad: notch G, H and B keys to make room for the red TrackPoint
      if (isThinkPad && rIdx === 3 && (cIdx === 5 || cIdx === 6)) {
        spec.d -= 0.016;
        spec.z -= 0.008;
      }
      if (isThinkPad && rIdx === 4 && cIdx === 5) {
        spec.d -= 0.016;
        spec.z += 0.008;
      }

      keys.push(spec);
    });
  });

  return { keys, wasdKeys, specialKey };
}

/**
 * Backlit LED keyboard deck tailored to each laptop model's real hardware layout.
 */
function KeyboardDeck({
  brand,
  colorway,
  deckTopY,
  isLidOpen,
  isKeyboardLit,
  prefersReducedMotion = false,
  onTogglePower,
  onPowerHoverChange,
}: {
  brand: LaptopBrandId;
  colorway: LaptopColorway;
  deckTopY: number;
  isLidOpen: boolean;
  isKeyboardLit: boolean;
  prefersReducedMotion?: boolean;
  onTogglePower: () => void;
  onPowerHoverChange: (hovered: boolean) => void;
}) {
  const ledLevelRef = useRef(0);
  const powerPressRef = useRef(0);
  const powerDownPosRef = useRef<{ x: number; y: number } | null>(null);
  const [isPowerHovered, setIsPowerHovered] = useState(false);
  const wellLedMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const keyMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const wasdMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const trackpadLedMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const powerCapMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const powerGroupRef = useRef<THREE.Group>(null);
  const keysMeshRef = useRef<THREE.InstancedMesh>(null);
  const wasdMeshRef = useRef<THREE.InstancedMesh>(null);

  const isMac = brand === 'apple';
  const isThinkPad = brand === 'thinkpad';
  const isRog = brand === 'rog';
  const isHp = brand === 'hp';
  const isLightKeys = colorway.id === 'platinum-white';
  const isLightShell = colorway.id === 'storm-silver';

  const { keys, wasdKeys, specialKey } = useMemo(() => buildKeyLayout(brand), [brand]);

  // Layout effect so instances are positioned before the first frame renders
  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const mesh = keysMeshRef.current;
    if (mesh) {
      keys.forEach((k, idx) => {
        dummy.position.set(k.x, 0.008, k.z);
        dummy.scale.set(k.w, 0.014, k.d);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    }

    const wasdMesh = wasdMeshRef.current;
    if (wasdMesh && wasdKeys.length > 0) {
      wasdKeys.forEach((k, idx) => {
        dummy.position.set(k.x, 0.009, k.z);
        dummy.scale.set(k.w, 0.015, k.d);
        dummy.updateMatrix();
        wasdMesh.setMatrixAt(idx, dummy.matrix);
      });
      wasdMesh.instanceMatrix.needsUpdate = true;
      wasdMesh.computeBoundingSphere();
    }
  }, [keys, wasdKeys, colorway.id]);

  useEffect(() => {
    if (wellLedMatRef.current) wellLedMatRef.current.emissiveIntensity = 0;
    if (keyMatRef.current) keyMatRef.current.emissiveIntensity = 0;
    if (wasdMatRef.current) wasdMatRef.current.emissiveIntensity = 0;
    if (trackpadLedMatRef.current) trackpadLedMatRef.current.emissiveIntensity = 0;
  }, [brand, colorway.id]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    ledLevelRef.current = prefersReducedMotion
      ? isKeyboardLit
        ? 1
        : 0
      : THREE.MathUtils.lerp(
          ledLevelRef.current,
          isKeyboardLit ? 1 : 0,
          1 - Math.exp(-10 * dt),
        );
    const lvl = ledLevelRef.current;

    if (wellLedMatRef.current) {
      wellLedMatRef.current.emissiveIntensity = lvl * (isRog ? 1.15 : 0.78);
    }
    if (keyMatRef.current) {
      keyMatRef.current.emissiveIntensity =
        lvl * (isRog ? 0.36 : isLightKeys ? 0.12 : 0.26);
    }
    if (wasdMatRef.current) {
      const pulse = prefersReducedMotion ? 1 : 0.88 + Math.sin(t * 2.8) * 0.12;
      wasdMatRef.current.emissiveIntensity = Math.max(0.22, lvl * 1.1 * pulse);
    }
    if (trackpadLedMatRef.current) {
      const pulse = prefersReducedMotion ? 1 : 0.85 + Math.cos(t * 2.4) * 0.15;
      trackpadLedMatRef.current.emissiveIntensity = Math.max(0.16, lvl * 1.05 * pulse);
    }

    // Soft tactile press return & gentle breathing glow on the lightly-red power switch
    powerPressRef.current = prefersReducedMotion
      ? 0
      : THREE.MathUtils.lerp(powerPressRef.current, 0, 1 - Math.exp(-12 * dt));
    if (powerGroupRef.current && specialKey) {
      powerGroupRef.current.position.y = 0.011 - powerPressRef.current * 0.006;
    }
    if (powerCapMatRef.current) {
      const idleBreath =
        !isLidOpen
          ? 0.05
          : isKeyboardLit
            ? 0.9
            : prefersReducedMotion
              ? 0.32
              : 0.26 + Math.sin(t * 2.2) * 0.1;
      const hoverBoost = isLidOpen && isPowerHovered ? 0.25 : 0;
      powerCapMatRef.current.emissiveIntensity = idleBreath + hoverBoost;
    }
  });

  const touchpad = isMac
    ? { w: 1.12, d: 0.56, z: 0.47 }
    : isThinkPad
      ? { w: 0.88, d: 0.44, z: 0.495 }
      : isRog
        ? { w: 1.04, d: 0.53, z: 0.47 }
        : { w: 0.98, d: 0.5, z: 0.47 };

  // Subtle contrast rim around trackpad so interior hardware is always visible
  const trackpadRimColor = isRog
    ? '#7dd3fc'
    : isThinkPad
      ? isLightShell
        ? '#6b7385'
        : '#4b5262'
      : '#64748b';

  return (
    <group position={[0, deckTopY + 0.001, 0.02]}>
      {/* Recessed keyboard well with LED underglow */}
      <mesh position={[0, -0.002, -0.21]} receiveShadow>
        <boxGeometry args={[KEY_ROW_WIDTH + 0.04, 0.01, 0.73]} />
        <meshStandardMaterial
          ref={wellLedMatRef}
          color="#101318"
          roughness={0.7}
          emissive={colorway.ledColor}
        />
      </mesh>

      {/* Instanced backlit keycaps (keyed by brand only so color changes never reset matrices) */}
      <instancedMesh
        key={`keys-${brand}`}
        ref={keysMeshRef}
        args={[undefined, undefined, keys.length]}
        castShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          ref={keyMatRef}
          color={colorway.keyColor}
          metalness={0.16}
          roughness={isThinkPad ? 0.52 : 0.4}
          emissive={colorway.ledColor}
        />
      </instancedMesh>

      {/* Asus Zephyrus: Distinct light-blue highlighted WASD keycaps */}
      {isRog && wasdKeys.length > 0 && (
        <instancedMesh
          key={`wasd-${brand}`}
          ref={wasdMeshRef}
          args={[undefined, undefined, wasdKeys.length]}
          castShadow
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            ref={wasdMatRef}
            color={isLightKeys ? '#7dd3fc' : '#bae6fd'}
            metalness={0.22}
            roughness={0.24}
            emissive="#7dd3fc"
          />
        </instancedMesh>
      )}

      {/* Physical lightly-red power switch on the laptop deck (all brands) */}
      {specialKey && (
        <group
          ref={powerGroupRef}
          position={[specialKey.x, 0.011, specialKey.z]}
        >
          {/* Generous invisible hit volume for effortless clicking */}
          <mesh
            position={[0, 0.015, 0]}
            onPointerOver={(e) => {
              if (!isLidOpen) return;
              e.stopPropagation();
              setIsPowerHovered(true);
              onPowerHoverChange(true);
            }}
            onPointerOut={() => {
              setIsPowerHovered(false);
              onPowerHoverChange(false);
            }}
            onPointerDown={(e) => {
              if (!isLidOpen) return;
              e.stopPropagation();
              powerDownPosRef.current = { x: e.clientX, y: e.clientY };
            }}
            onClick={(e) => {
              if (!isLidOpen) return;
              e.stopPropagation();
              const start = powerDownPosRef.current;
              if (
                start &&
                (Math.abs(e.clientX - start.x) > 6 ||
                  Math.abs(e.clientY - start.y) > 6)
              ) {
                return;
              }
              powerPressRef.current = 1;
              onTogglePower();
            }}
          >
            <boxGeometry args={[0.26, 0.08, 0.24]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          {/* Subtle metallic collar around the switch */}
          <mesh position={[0, -0.002, 0]}>
            <boxGeometry args={[specialKey.w + 0.018, 0.012, specialKey.d + 0.018]} />
            <meshStandardMaterial color="#382529" metalness={0.55} roughness={0.32} />
          </mesh>

          {/* Lightly-red physical power switch cap */}
          <mesh castShadow>
            <boxGeometry args={[specialKey.w + 0.006, 0.018, specialKey.d + 0.006]} />
            <meshStandardMaterial
              ref={powerCapMatRef}
              color={isKeyboardLit ? '#f07474' : '#d96b6b'}
              emissive="#ef4444"
              emissiveIntensity={0.28}
              metalness={0.2}
              roughness={0.3}
            />
          </mesh>

          {/* Crisp power-ring glyph & tiny indicator dot on top */}
          <mesh position={[0, 0.0096, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.014, 0.019, 24]} />
            <meshStandardMaterial
              color={isKeyboardLit ? '#fff5f5' : '#fde8e8'}
              emissive={isKeyboardLit ? '#fff5f5' : '#fca5a5'}
              emissiveIntensity={isKeyboardLit ? 1.1 : 0.25}
              roughness={0.25}
            />
          </mesh>
          <mesh position={[0, 0.0098, -0.014]}>
            <boxGeometry args={[0.005, 0.002, 0.014]} />
            <meshStandardMaterial
              color={isKeyboardLit ? '#fff5f5' : '#fde8e8'}
              emissive={isKeyboardLit ? '#fff5f5' : '#fca5a5'}
              emissiveIntensity={isKeyboardLit ? 1.1 : 0.25}
            />
          </mesh>
        </group>
      )}

      {/* Macbook Pro: speaker grilles flanking the keyboard */}
      {isMac &&
        [-1.18, 1.18].map((sx) => (
          <mesh key={sx} position={[sx, 0.001, -0.21]}>
            <boxGeometry args={[0.12, 0.004, 0.7]} />
            <meshStandardMaterial color="#1f232b" roughness={0.75} />
          </mesh>
        ))}

      {/* HP OmniBook: full-width speaker grille above the keyboard */}
      {isHp && (
        <mesh position={[0, 0.001, -0.63]}>
          <boxGeometry args={[KEY_ROW_WIDTH, 0.004, 0.06]} />
          <meshStandardMaterial color="#1e2430" roughness={0.75} />
        </mesh>
      )}

      {/* ThinkPad P1: red TrackPoint + sculpted 3-button bar flush above trackpad */}
      {isThinkPad && (
        <>
          <mesh position={[TRACKPOINT_X, 0.015, TRACKPOINT_Z]}>
            <cylinderGeometry args={[0.021, 0.023, 0.022, 20]} />
            <meshStandardMaterial
              color="#e11d48"
              emissive="#e11d48"
              emissiveIntensity={0.28}
              roughness={0.48}
            />
          </mesh>

          {/* Sculpted 3 physical TrackPoint buttons sitting directly flush above the touchpad */}
          <group position={[0, 0.0055, 0.225]}>
            {/* Recessed button tray */}
            <mesh position={[0, -0.0035, 0]}>
              <boxGeometry args={[0.9, 0.006, 0.082]} />
              <meshStandardMaterial color="#16181f" roughness={0.65} />
            </mesh>

            {/* Left & Right TrackPoint buttons with authentic horizontal red top accent strip */}
            {[-0.275, 0.275].map((bx) => (
              <group key={bx} position={[bx, 0, 0]}>
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.31, 0.011, 0.07]} />
                  <meshStandardMaterial
                    color={isLightShell ? '#363b47' : '#252933'}
                    roughness={0.45}
                    metalness={0.18}
                  />
                </mesh>
                <mesh position={[0, 0.006, -0.022]}>
                  <boxGeometry args={[0.25, 0.0018, 0.008]} />
                  <meshStandardMaterial color="#e11d48" roughness={0.38} />
                </mesh>
              </group>
            ))}

            {/* Center scroll button with tactile raised dots */}
            <group position={[0, 0.0008, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.21, 0.0115, 0.07]} />
                <meshStandardMaterial
                  color={isLightShell ? '#3d4250' : '#2a2f3a'}
                  roughness={0.42}
                  metalness={0.18}
                />
              </mesh>
              {[-0.035, 0, 0.035].map((dx) => (
                <mesh key={dx} position={[dx, 0.0064, 0]}>
                  <cylinderGeometry args={[0.006, 0.006, 0.002, 10]} />
                  <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
                </mesh>
              ))}
            </group>
          </group>
        </>
      )}

      {/* Touchpad with chamfered/LED rim so it stands out on all colorways */}
      <group position={[0, 0.0025, touchpad.z]}>
        {/* Outer rim / Asus Zephyrus glowing light-blue LED trackpad border */}
        <mesh position={[0, -0.0005, 0]}>
          <boxGeometry args={[touchpad.w + 0.024, 0.007, touchpad.d + 0.024]} />
          {isRog ? (
            <meshStandardMaterial
              ref={trackpadLedMatRef}
              color="#7dd3fc"
              emissive="#7dd3fc"
              roughness={0.2}
            />
          ) : (
            <meshStandardMaterial
              color={trackpadRimColor}
              metalness={0.55}
              roughness={0.3}
            />
          )}
        </mesh>

        {/* Main touchpad glass surface */}
        <mesh position={[0, 0.001, 0]} receiveShadow>
          <boxGeometry args={[touchpad.w, 0.007, touchpad.d]} />
          <meshStandardMaterial
            color={
              isThinkPad
                ? isLightShell
                  ? '#9aa2b0'
                  : '#242832'
                : colorway.deckColor
            }
            metalness={isThinkPad ? 0.28 : colorway.metalness * 0.85}
            roughness={isThinkPad ? 0.32 : 0.2}
          />
        </mesh>

        {/* Asus Zephyrus: subtle glowing light-blue accent lines inside trackpad */}
        {isRog && (
          <>
            <mesh position={[0, 0.004, -touchpad.d / 2 + 0.025]}>
              <boxGeometry args={[touchpad.w * 0.55, 0.001, 0.008]} />
              <meshStandardMaterial
                color="#bae6fd"
                emissive="#7dd3fc"
                emissiveIntensity={isKeyboardLit ? 1.15 : 0.22}
              />
            </mesh>
            <mesh position={[0, 0.004, touchpad.d / 2 - 0.025]}>
              <boxGeometry args={[touchpad.w * 0.55, 0.001, 0.008]} />
              <meshStandardMaterial
                color="#bae6fd"
                emissive="#7dd3fc"
                emissiveIntensity={isKeyboardLit ? 1.15 : 0.22}
              />
            </mesh>
          </>
        )}
      </group>
    </group>
  );
}

/* ================================================================
   LID BRAND EMBLEMS (real-market placement)
   ================================================================ */

const LID_DECAL_ROTATION: [number, number, number] = [-Math.PI / 2, 0, Math.PI];
const LID_SURFACE_Y = 0.0615;

/** ThinkPad wordmark (red i-dot), i-dot glow mask and Lenovo tag textures. */
function createThinkPadLidTextures(logoColor: string) {
  const baseline = 100;
  const dotY = baseline - 66;
  const x0 = 24;

  const measureCtx = document.createElement('canvas').getContext('2d');
  let wTh = 150;
  let wI = 24;
  if (measureCtx) {
    measureCtx.font = '700 84px "Helvetica Neue", Arial, sans-serif';
    wTh = measureCtx.measureText('Th').width;
    wI = measureCtx.measureText('\u0131').width;
  }
  const dotX = x0 + wTh + wI / 2;

  const logoMap = makeCanvasTexture(512, 128, (ctx) => {
    ctx.font = '700 84px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = logoColor;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('Th', x0, baseline);
    ctx.fillText('\u0131', x0 + wTh, baseline);
    ctx.fillText('nkPad', x0 + wTh + wI, baseline);
    ctx.fillStyle = '#e4002b';
    ctx.beginPath();
    ctx.arc(dotX, dotY, 10, 0, Math.PI * 2);
    ctx.fill();
  });

  const dotMap = makeCanvasTexture(512, 128, (ctx) => {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(dotX, dotY, 10, 0, Math.PI * 2);
    ctx.fill();
  });

  const lenovoMap = makeCanvasTexture(256, 64, (ctx) => {
    ctx.font = '600 40px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = logoColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Lenovo', 128, 34);
  });

  return { logoMap, dotMap, lenovoMap };
}

function ThinkPadLidBadges({
  colorway,
  isPoweredOn,
}: {
  colorway: LaptopColorway;
  isPoweredOn: boolean;
}) {
  const { logoMap, dotMap, lenovoMap } = useMemo(
    () => createThinkPadLidTextures(colorway.logoColor),
    [colorway.logoColor],
  );

  useEffect(() => {
    return () => {
      logoMap.dispose();
      dotMap.dispose();
      lenovoMap.dispose();
    };
  }, [logoMap, dotMap, lenovoMap]);

  return (
    <>
      {/* ThinkPad wordmark at top-left corner, tilted 30°, with red status LED dot underneath */}
      <group
        position={[0.88, LID_SURFACE_Y, 1.42]}
        rotation={[0, -Math.PI / 6, 0]}
      >
        <mesh rotation={LID_DECAL_ROTATION}>
          <planeGeometry args={[0.44, 0.11]} />
          <meshStandardMaterial
            map={logoMap}
            emissive="#ff1a3c"
            emissiveMap={dotMap}
            emissiveIntensity={isPoweredOn ? 1.8 : 0.2}
            transparent
            alphaTest={0.3}
            metalness={0.4}
            roughness={0.35}
            polygonOffset
            polygonOffsetFactor={-2}
          />
        </mesh>

        {/* Dedicated red power indicator dot directly below the ThinkPad logo */}
        <mesh position={[0, 0.003, -0.068]}>
          <sphereGeometry args={[0.015, 16, 16]} />
          <meshStandardMaterial
            color={isPoweredOn ? '#ff1a3c' : '#4c0519'}
            emissive="#ff1a3c"
            emissiveIntensity={isPoweredOn ? 2.4 : 0.08}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Lenovo tag at opposite bottom-right corner */}
      <mesh position={[-0.96, LID_SURFACE_Y, 0.22]} rotation={LID_DECAL_ROTATION}>
        <planeGeometry args={[0.2, 0.05]} />
        <meshStandardMaterial
          map={lenovoMap}
          transparent
          alphaTest={0.3}
          metalness={0.5}
          roughness={0.35}
          polygonOffset
          polygonOffsetFactor={-2}
        />
      </mesh>
    </>
  );
}

/**
 * HP OmniBook 4-slash minimalist logo combining Black, Silver, and Deep Blue.
 */
function HpOmniBookLidLogo({ colorway }: { colorway: LaptopColorway }) {
  const isSilverShell = colorway.id === 'glacier-silver';
  const isBlueShell = colorway.id === 'atmospheric-blue';

  // Combine Black (#181b22), Silver (#f1f5f9) and Deep Blue (#1d4ed8) across the 4 strokes & medallion
  const outerSlashColor = isSilverShell
    ? '#181b22' // Black chrome on silver shell
    : '#f1f5f9'; // Silver chrome on dark/blue shells
  const innerSlashColor = isBlueShell
    ? '#93c5fd' // Ice-sapphire blue on blue shell
    : '#1d4ed8'; // Deep sapphire blue on silver/black shells
  const plateColor = isSilverShell ? '#1e293b' : '#111827';

  return (
    <group position={[0, 0.06, 0.86]}>
      {/* Subtle deep-blue & black recessed medallion base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <ringGeometry args={[0.135, 0.16, 36]} />
        <meshStandardMaterial color="#1d4ed8" metalness={0.65} roughness={0.25} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.0015, 0]}>
        <circleGeometry args={[0.136, 36]} />
        <meshStandardMaterial color={plateColor} metalness={0.45} roughness={0.35} />
      </mesh>

      {/* Iconic HP 4-slash strokes (////) in Silver, Deep Blue, and Black */}
      <group rotation={[0, 0.34, 0]} position={[0, 0.0025, 0]}>
        <mesh position={[-0.063, 0, 0.016]}>
          <boxGeometry args={[0.022, 0.005, 0.145]} />
          <meshStandardMaterial color={outerSlashColor} metalness={0.6} roughness={0.18} />
        </mesh>
        <mesh position={[-0.021, 0, -0.014]}>
          <boxGeometry args={[0.022, 0.005, 0.19]} />
          <meshStandardMaterial color={innerSlashColor} metalness={0.55} roughness={0.2} />
        </mesh>
        <mesh position={[0.021, 0, 0.014]}>
          <boxGeometry args={[0.022, 0.005, 0.19]} />
          <meshStandardMaterial color={outerSlashColor} metalness={0.6} roughness={0.18} />
        </mesh>
        <mesh position={[0.063, 0, -0.016]}>
          <boxGeometry args={[0.022, 0.005, 0.145]} />
          <meshStandardMaterial color={innerSlashColor} metalness={0.55} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

function AppleLidLogo({
  colorway,
  yOffset = 0.0595,
}: {
  colorway: LaptopColorway;
  yOffset?: number;
}) {
  const appleBodyGeometry = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.105);
    s.bezierCurveTo(0.045, -0.125, 0.105, -0.08, 0.115, -0.01);
    s.bezierCurveTo(0.125, 0.065, 0.07, 0.11, 0.025, 0.095);
    s.bezierCurveTo(0.008, 0.088, -0.008, 0.088, -0.025, 0.095);
    s.bezierCurveTo(-0.06, 0.108, -0.095, 0.085, -0.108, 0.055);
    s.bezierCurveTo(-0.072, 0.035, -0.072, -0.025, -0.112, -0.045);
    s.bezierCurveTo(-0.095, -0.095, -0.045, -0.125, 0, -0.105);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.003, bevelEnabled: false });
    geo.rotateX(Math.PI / 2);
    geo.translate(0, 0.003, 0);
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      appleBodyGeometry.dispose();
    };
  }, [appleBodyGeometry]);

  return (
    <group position={[0, yOffset, 0.86]}>
      <mesh geometry={appleBodyGeometry}>
        <meshStandardMaterial
          color={colorway.logoColor}
          metalness={0.35}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[-0.015, 0.002, 0.135]} rotation={[-Math.PI / 2, 0, 0.55]}>
        <capsuleGeometry args={[0.016, 0.038, 4, 8]} />
        <meshStandardMaterial
          color={colorway.logoColor}
          metalness={0.35}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}

function ZephyrusSlash({
  colorway,
  isPoweredOn,
}: {
  colorway: LaptopColorway;
  isPoweredOn: boolean;
}) {
  const slashOffsets = [-0.66, -0.5, -0.34, -0.18, -0.02, 0.14, 0.3, 0.46, 0.62];
  const channelColor = useMemo(
    () => `#${new THREE.Color(colorway.shellColor).multiplyScalar(0.55).getHexString()}`,
    [colorway.shellColor],
  );

  return (
    <group position={[0, 0.0605, 0.86]}>
      <group rotation={[0, 0.52, 0]}>
        <mesh>
          <boxGeometry args={[1.66, 0.002, 0.056]} />
          <meshStandardMaterial color={channelColor} roughness={0.45} metalness={0.4} />
        </mesh>
        {slashOffsets.map((sx) => (
          <mesh key={sx} position={[sx, 0.002, 0]}>
            <boxGeometry args={[0.1, 0.0025, 0.024]} />
            <meshStandardMaterial
              color="#e0f2fe"
              emissive="#7dd3fc"
              emissiveIntensity={isPoweredOn ? 1.5 : 0.28}
            />
          </mesh>
        ))}
      </group>

      {/* ROG corner light-blue badge */}
      <mesh position={[-0.96, 0.002, 0.58]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.11, 0.005, 0.11]} />
        <meshStandardMaterial
          color="#bae6fd"
          emissive="#7dd3fc"
          emissiveIntensity={isPoweredOn ? 1.2 : 0.32}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

function LaptopModel({
  brand,
  colorwayId,
  wallpaperUrl,
  isLidOpen,
  lidDragAngle = null,
  isScreenOn,
  isDialogOpen,
  prefersReducedMotion = false,
  onToggleLid,
  onTogglePower,
  onScreenWallpaperClick,
}: Laptop3DProps) {
  const brandConfig = LAPTOP_BRANDS[brand];
  const colorway = getLaptopColorway(brand, colorwayId);
  const isMac = brand === 'apple';
  const isThinkPad = brand === 'thinkpad';
  const isRog = brand === 'rog';
  const isHp = brand === 'hp';

  const laptopRootRef = useRef<THREE.Group>(null);
  const hingeRef = useRef<THREE.Group>(null);
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const hingeVelRef = useRef(0);
  const currentPowerRef = useRef(0);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const fallbackWallpaper = useMemo(() => createHardcodedWallpaperTexture(), []);
  const carbonWeave = useMemo(() => createCarbonWeaveTexture(), []);
  const screenOffColor = useMemo(() => new THREE.Color('#06080c'), []);
  const screenOnColor = useMemo(() => new THREE.Color('#ffffff'), []);
  const normalizedUrl = (wallpaperUrl ?? DEFAULT_WALLPAPER_URL).trim();
  const [loadedWallpaper, setLoadedWallpaper] = useState<{
    url: string;
    texture: THREE.Texture;
  } | null>(null);

  useEffect(() => {
    if (!normalizedUrl) return;

    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load(
      normalizedUrl,
      (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        setLoadedWallpaper({ url: normalizedUrl, texture: tex });
      },
      undefined,
      () => {
        if (!cancelled) setLoadedWallpaper(null);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [normalizedUrl]);

  useEffect(() => {
    return () => {
      fallbackWallpaper.dispose();
      carbonWeave.dispose();
    };
  }, [fallbackWallpaper, carbonWeave]);

  useEffect(() => {
    const textureToDispose = loadedWallpaper?.texture;
    return () => {
      if (textureToDispose) {
        textureToDispose.dispose();
      }
    };
  }, [loadedWallpaper]);

  useEffect(() => {
    if (screenMatRef.current) {
      screenMatRef.current.color.copy(screenOffColor);
      screenMatRef.current.emissiveIntensity = 0;
      screenMatRef.current.roughness = 0.08;
    }
  }, [screenOffColor]);

  useEffect(() => {
    document.body.style.cursor = isHovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [isHovered]);

  const activeWallpaper =
    loadedWallpaper && loadedWallpaper.url === normalizedUrl
      ? loadedWallpaper.texture
      : fallbackWallpaper;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (hingeRef.current) {
      const targetAngle =
        lidDragAngle !== null ? lidDragAngle : isLidOpen ? -1.86 : 0;

      if (prefersReducedMotion) {
        hingeRef.current.rotation.x = targetAngle;
        hingeVelRef.current = 0;
      } else if (lidDragAngle !== null) {
        // Slow, silky tracking while dragging cursor up/down
        const dragAlpha = 1 - Math.exp(-5.5 * dt);
        hingeRef.current.rotation.x = THREE.MathUtils.lerp(
          hingeRef.current.rotation.x,
          targetAngle,
          dragAlpha,
        );
        hingeVelRef.current = 0;
      } else {
        // Slow, dreamy floating open/close glide (extra gentle when closing)
        const stiffness = isLidOpen ? 5.2 : 3.8;
        const damping = isLidOpen ? 4.5 : 3.9;
        const maxSpeed = isLidOpen ? 1.2 : 1.05;
        const force = (targetAngle - hingeRef.current.rotation.x) * stiffness;
        hingeVelRef.current = THREE.MathUtils.clamp(
          hingeVelRef.current + force * dt,
          -maxSpeed,
          maxSpeed,
        );
        hingeVelRef.current *= Math.exp(-damping * dt);
        hingeRef.current.rotation.x = THREE.MathUtils.clamp(
          hingeRef.current.rotation.x + hingeVelRef.current * dt,
          -1.92,
          0,
        );
      }
    }

    if (laptopRootRef.current) {
      const lidRatio = hingeRef.current
        ? Math.min(1, Math.max(0, -hingeRef.current.rotation.x / 1.86))
        : isLidOpen
          ? 1
          : 0;

      if (prefersReducedMotion) {
        laptopRootRef.current.position.y = isHovered ? 0.015 : 0;
        laptopRootRef.current.rotation.x = 0;
        laptopRootRef.current.rotation.z = 0;
      } else {
        const floatAlpha = 1 - Math.exp(-3.0 * dt);
        const gentleBob =
          Math.sin(t * 0.85) * 0.044 + Math.cos(t * 0.42) * 0.014;
        const targetY =
          (isDialogOpen ? gentleBob * 0.45 - 0.01 : gentleBob) +
          lidRatio * 0.032 +
          (isHovered ? 0.024 : 0);

        const hingeFloatPitch = THREE.MathUtils.clamp(
          hingeVelRef.current * 0.028,
          -0.06,
          0.06,
        );
        const targetRotX = Math.sin(t * 0.65) * 0.022 + hingeFloatPitch;
        const targetRotZ = Math.cos(t * 0.52) * 0.018;

        laptopRootRef.current.position.y = THREE.MathUtils.lerp(
          laptopRootRef.current.position.y,
          targetY,
          floatAlpha,
        );
        laptopRootRef.current.rotation.x = THREE.MathUtils.lerp(
          laptopRootRef.current.rotation.x,
          targetRotX,
          floatAlpha,
        );
        laptopRootRef.current.rotation.z = THREE.MathUtils.lerp(
          laptopRootRef.current.rotation.z,
          targetRotZ,
          floatAlpha,
        );
      }
    }

    currentPowerRef.current = prefersReducedMotion
      ? isLidOpen && isScreenOn
        ? 1
        : 0
      : THREE.MathUtils.lerp(
          currentPowerRef.current,
          isLidOpen && isScreenOn ? 1 : 0,
          1 - Math.exp(-5.5 * dt),
        );

    if (screenMatRef.current) {
      screenMatRef.current.color.lerpColors(
        screenOffColor,
        screenOnColor,
        currentPowerRef.current,
      );
      screenMatRef.current.emissiveIntensity = currentPowerRef.current * 0.92;
      screenMatRef.current.roughness = THREE.MathUtils.lerp(
        0.12,
        0.34,
        currentPowerRef.current,
      );
    }
  });

  const recordPointerDown = (e: ThreeEvent<PointerEvent>) => {
    pointerDownRef.current = { x: e.clientX, y: e.clientY };
  };

  const isCleanClick = (e: ThreeEvent<MouseEvent>) => {
    if (!pointerDownRef.current) return true;
    const dx = Math.abs(e.clientX - pointerDownRef.current.x);
    const dy = Math.abs(e.clientY - pointerDownRef.current.y);
    return dx < 6 && dy < 6;
  };

  const isPoweredOn = isLidOpen && isScreenOn;

  // Real chassis proportions: MacBook closes into a flush monolithic unibody slab
  const baseThickness = isThinkPad ? 0.11 : isMac ? 0.084 : 0.09;
  const chassisRadius = isThinkPad ? 0.014 : isMac ? 0.036 : isRog ? 0.024 : 0.022;
  const lidThickness = isMac ? 0.048 : 0.056;
  const lidRadius = isThinkPad ? 0.014 : isMac ? 0.024 : 0.02;
  const lidWidth = isMac ? 2.62 : 2.6;
  const lidDepth = isMac ? 1.75 : 1.72;
  const lidCenterY = isMac ? 0.028 : 0.032;
  const lidCenterZ = isMac ? 0.865 : 0.86;
  const hingeY = isThinkPad ? 0.058 : isMac ? 0.042 : 0.048;
  const hingeZ = isMac ? -0.865 : -0.84;

  const shellMap = colorway.weave ? carbonWeave : null;

  const screen = isMac
    ? { w: 2.44, h: 1.56, z: 0.855 }
    : { w: 2.32, h: 1.45, z: 0.84 };

  const hingeColor = isHp ? colorway.deckColor : '#242730';

  return (
    <group ref={laptopRootRef} scale={0.76}>
      <group position={[0, -0.22, 0]}>
        {/* ============================================================
            LOWER CHASSIS
           ============================================================ */}
        <RoundedBox
          args={[2.62, baseThickness, 1.76]}
          radius={chassisRadius}
          smoothness={4}
          castShadow
          receiveShadow
          onPointerDown={recordPointerDown}
          onClick={(e) => {
            e.stopPropagation();
            if (!isLidOpen && isCleanClick(e)) {
              onToggleLid();
            }
          }}
        >
          <meshStandardMaterial
            color={colorway.deckColor}
            map={shellMap}
            metalness={colorway.metalness}
            roughness={colorway.roughness}
          />
        </RoundedBox>

        {/* MacBook front thumb notch */}
        {isMac && (
          <mesh position={[0, baseThickness / 2 - 0.004, 0.87]}>
            <boxGeometry args={[0.4, 0.014, 0.03]} />
            <meshStandardMaterial color="#181a20" roughness={0.6} />
          </mesh>
        )}

        {/* Asus Zephyrus: Front & side light-blue LED bars + rear exhaust vents */}
        {isRog && (
          <>
            <mesh position={[0, -0.024, 0.881]}>
              <boxGeometry args={[1.95, 0.014, 0.012]} />
              <meshStandardMaterial
                color="#bae6fd"
                emissive="#7dd3fc"
                emissiveIntensity={isPoweredOn ? 1.4 : 0.35}
              />
            </mesh>
            {[-1.311, 1.311].map((sx) => (
              <mesh key={sx} position={[sx, -0.024, 0.45]}>
                <boxGeometry args={[0.01, 0.012, 0.55]} />
                <meshStandardMaterial
                  color="#bae6fd"
                  emissive="#7dd3fc"
                  emissiveIntensity={isPoweredOn ? 1.25 : 0.3}
                />
              </mesh>
            ))}
            <mesh position={[0, 0.004, -0.882]}>
              <boxGeometry args={[2.0, 0.03, 0.012]} />
              <meshStandardMaterial color="#14161c" roughness={0.75} />
            </mesh>
          </>
        )}

        {/* ThinkPad / OmniBook side ports hint */}
        {(isThinkPad || isHp) &&
          [-1.312, 1.312].map((px) => (
            <mesh key={px} position={[px, 0, -0.3]}>
              <boxGeometry args={[0.006, 0.026, 0.42]} />
              <meshStandardMaterial color="#14161c" roughness={0.75} />
            </mesh>
          ))}

        {/* Rubber feet */}
        {[
          [-1.08, -0.68],
          [1.08, -0.68],
          [-1.08, 0.68],
          [1.08, 0.68],
        ].map(([fx, fz]) => (
          <mesh key={`${fx}-${fz}`} position={[fx, -baseThickness / 2 - 0.004, fz]}>
            <cylinderGeometry args={[0.055, 0.055, 0.012, 16]} />
            <meshStandardMaterial color="#18181b" roughness={0.9} />
          </mesh>
        ))}

        <KeyboardDeck
          brand={brand}
          colorway={colorway}
          deckTopY={baseThickness / 2}
          isLidOpen={isLidOpen}
          isKeyboardLit={isPoweredOn}
          prefersReducedMotion={prefersReducedMotion}
          onTogglePower={onTogglePower}
          onPowerHoverChange={setIsHovered}
        />

        {/* Hinge: MacBook uses a recessed internal clutch (flush when closed); others use a rear barrel */}
        {isMac ? (
          <mesh position={[0, 0.022, -0.78]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.016, 0.016, 1.75, 16]} />
            <meshStandardMaterial color="#1f2229" roughness={0.5} metalness={0.5} />
          </mesh>
        ) : (
          <mesh position={[0, 0.044, -0.84]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.034, 0.034, isThinkPad ? 2.16 : 1.9, 20]} />
            <meshStandardMaterial
              color={hingeColor}
              metalness={isHp ? colorway.metalness : 0.45}
              roughness={isHp ? colorway.roughness : 0.42}
            />
          </mesh>
        )}

        {/* Screen bounce glow */}
        {isPoweredOn && (
          <pointLight
            position={[0, 0.65, 0.1]}
            intensity={1.65}
            distance={3.4}
            color={isRog ? '#38bdf8' : '#93c5fd'}
          />
        )}

        {/* ============================================================
            HINGE PIVOT & DISPLAY LID (0 rad = closed, -1.86 rad = open)
           ============================================================ */}
        <group ref={hingeRef} position={[0, hingeY, hingeZ]}>
          <RoundedBox
            args={[lidWidth, lidThickness, lidDepth]}
            radius={lidRadius}
            smoothness={4}
            position={[0, lidCenterY, lidCenterZ]}
            castShadow
            receiveShadow
            onPointerOver={(e) => {
              e.stopPropagation();
              setIsHovered(true);
            }}
            onPointerOut={() => setIsHovered(false)}
            onPointerDown={recordPointerDown}
            onClick={(e) => {
              e.stopPropagation();
              if (isCleanClick(e)) {
                onToggleLid();
              }
            }}
          >
            <meshStandardMaterial
              color={colorway.shellColor}
              map={shellMap}
              metalness={colorway.metalness}
              roughness={colorway.roughness}
            />
          </RoundedBox>

          {/* Brand emblem on the outer lid */}
          {isMac && <AppleLidLogo colorway={colorway} yOffset={0.0525} />}
          {isThinkPad && <ThinkPadLidBadges colorway={colorway} isPoweredOn={isPoweredOn} />}
          {isRog && <ZephyrusSlash colorway={colorway} isPoweredOn={isPoweredOn} />}
          {isHp && <HpOmniBookLidLogo colorway={colorway} />}

          {/* Inner screen bezel */}
          <mesh position={[0, -0.002, lidCenterZ]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.5, 1.64]} />
            <meshStandardMaterial color={brandConfig.bezelColor} roughness={0.38} />
          </mesh>

          {/* MacBook camera notch */}
          {isMac && (
            <mesh position={[0, -0.0095, 1.615]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.22, 0.045]} />
              <meshStandardMaterial color="#050608" roughness={0.5} />
            </mesh>
          )}

          {/* Webcam */}
          <mesh
            position={[0, isMac ? -0.0105 : -0.007, isMac ? 1.618 : 1.635]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[0.014, 16]} />
            <meshStandardMaterial
              color={isPoweredOn ? '#34d399' : '#334155'}
              emissive={isPoweredOn ? '#10b981' : '#000000'}
              emissiveIntensity={0.8}
            />
          </mesh>

          {/* Active display panel */}
          <mesh
            position={[0, -0.008, screen.z]}
            rotation={[Math.PI / 2, 0, 0]}
            onPointerOver={(e) => {
              if (isPoweredOn) {
                e.stopPropagation();
                setIsHovered(true);
              }
            }}
            onPointerOut={() => setIsHovered(false)}
            onPointerDown={recordPointerDown}
            onClick={(e) => {
              e.stopPropagation();
              if (!isCleanClick(e)) return;
              if (!isLidOpen) {
                onToggleLid();
                return;
              }
              if (isScreenOn) {
                onScreenWallpaperClick();
              }
            }}
          >
            <planeGeometry args={[screen.w, screen.h]} />
            <meshStandardMaterial
              ref={screenMatRef}
              map={activeWallpaper}
              emissive="#ffffff"
              emissiveMap={activeWallpaper}
              metalness={0.02}
              polygonOffset
              polygonOffsetFactor={-1}
              polygonOffsetUnits={-1}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  CanvasErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="grid h-full w-full place-items-center p-6">
          <div className="rpg-window max-w-md p-6 text-center">
            <p className="font-serif text-lg font-semibold text-[var(--ink-primary)]">
              3D workstation view unavailable
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              3D workstation view unavailable. Use the navigation bar above to browse pages.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Laptop3D(props: Laptop3DProps) {
  const { isActive = true } = props;

  return (
    <div
      className="h-full w-full"
      role="img"
      aria-label="Interactive 3D laptop model. Drag to orbit, scroll to zoom."
    >
      <CanvasErrorBoundary>
        <Canvas
          frameloop={isActive ? 'always' : 'never'}
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.75]}
          camera={{ position: [0, 1.55, 5.4], fov: 34 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.shadowMap.enabled = true;
            gl.shadowMap.type = THREE.PCFShadowMap;
          }}
        >
          <ResponsiveCameraRig
            isCameraLocked={props.isCameraLocked}
            prefersReducedMotion={props.prefersReducedMotion}
          />

          {/* Brighter studio lighting so dark laptop interiors & keycaps are clearly visible */}
          <ambientLight intensity={1.35} />
          <hemisphereLight args={['#ffffff', '#64748b', 0.9]} />

          <directionalLight
            position={[4, 7, 5]}
            intensity={2.4}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />

          <directionalLight position={[-4, 5, -3]} intensity={1.35} color="#f1f5f9" />
          <directionalLight position={[0, 6, 3.5]} intensity={1.1} color="#ffffff" />

          <pointLight position={[0, 4.4, 3.8]} intensity={7} distance={14} color="#ffffff" />

          <LaptopModel {...props} />

          <ContactShadows
            position={[0, -0.34, 0]}
            opacity={0.34}
            scale={5.2}
            blur={2.2}
            far={2.6}
            frames={1}
            resolution={256}
            color="#0f172a"
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
