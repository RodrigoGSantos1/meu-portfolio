"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

type OrbSceneProps = {
  /** Lower segment count and pixel ratio for phones. */
  lowPower: boolean;
  /** Static render, no rotation or morphing. */
  reducedMotion: boolean;
  /** Whether the canvas is on screen. Rendering stops when it is not. */
  active: boolean;
  onReady: () => void;
  onFail: () => void;
};

/*
 * Organic chrome blob. The surface is displaced in the vertex shader from a sum of smooth sine
 * fields, so it morphs slowly at zero CPU cost, and normals are rebuilt from the displaced
 * neighbours so reflections stay correct. Lighting comes from a hand-built studio environment
 * (lime and violet strips on a dark room), so no HDR file is downloaded.
 */
const blobGlsl = /* glsl */ `
float blobField(vec3 n, float t) {
  float a = sin(n.x * 2.4 + t * 0.55 + n.y * 1.6) * cos(n.z * 2.2 - t * 0.4 + n.x * 1.2);
  float b = sin(n.y * 4.3 - t * 0.7 + n.z * 3.1) * cos(n.x * 3.6 + t * 0.5);
  float c = sin(n.z * 7.0 + n.x * 5.0 + t * 0.9);
  return 0.2 * a + 0.09 * b + 0.03 * c;
}
vec3 blobPosition(vec3 p) {
  vec3 n = normalize(p);
  return n * (1.0 + blobField(n, uTime));
}
vec3 blobNormal(vec3 p) {
  vec3 n = normalize(p);
  vec3 up = abs(n.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  vec3 t1 = normalize(cross(n, up));
  vec3 t2 = cross(n, t1);
  float e = 0.012;
  vec3 c = blobPosition(n);
  vec3 a = blobPosition(normalize(n + t1 * e));
  vec3 b = blobPosition(normalize(n + t2 * e));
  return normalize(cross(a - c, b - c));
}
`;

type PointerState = { x: number; y: number };

/** Normalised cursor position (-1..1) over the whole window, so the orb reacts anywhere in the hero. */
function usePointer(): RefObject<PointerState> {
  const pointer = useRef<PointerState>({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

function Blob({
  lowPower,
  reducedMotion,
}: Pick<OrbSceneProps, "lowPower" | "reducedMotion">) {
  const pointer = usePointer();
  const group = useRef<THREE.Group>(null);
  // A ref keeps the shader clock mutable without touching memoized values from useFrame.
  const timeUniform = useRef({ value: 6 });

  const material = useMemo(() => {
    const physical = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#eef0f6"),
      metalness: 1,
      roughness: 0.06,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.6,
    });
    physical.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = timeUniform.current;
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `#include <common>\nuniform float uTime;\n${blobGlsl}`,
        )
        .replace(
          "#include <beginnormal_vertex>",
          "vec3 objectNormal = blobNormal(position);\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3(tangent.xyz);\n#endif",
        )
        .replace(
          "#include <begin_vertex>",
          "vec3 transformed = blobPosition(position);\n#ifdef USE_ALPHAHASH\nvPosition = vec3(position);\n#endif",
        );
    };
    return physical;
  }, []);

  const geometry = useMemo(
    () =>
      lowPower
        ? new THREE.SphereGeometry(1, 72, 48)
        : new THREE.SphereGeometry(1, 160, 112),
    [lowPower],
  );

  useEffect(
    () => () => {
      material.dispose();
      geometry.dispose();
    },
    [material, geometry],
  );

  useFrame((state, delta) => {
    const target = group.current;
    if (!target || reducedMotion) return;
    timeUniform.current.value += delta;
    const t = state.clock.elapsedTime;
    // Without a mouse (touch devices) the orb drifts on its own so it never feels frozen.
    const x = pointer.current.x || Math.sin(t * 0.25) * 0.35;
    const y = pointer.current.y || Math.cos(t * 0.2) * 0.2;
    // Slow auto rotation plus damped response to the cursor.
    const damping = 1 - Math.pow(0.002, delta);
    target.rotation.y +=
      (state.clock.elapsedTime * 0.1 + x * 0.55 - target.rotation.y) * damping;
    target.rotation.x += (0.18 - y * 0.35 - target.rotation.x) * damping;
    target.position.x += (x * 0.18 - target.position.x) * damping;
    target.position.y += (y * 0.12 - target.position.y) * damping;
  });

  return (
    <group ref={group} rotation={[0.18, 0.6, 0]}>
      <mesh geometry={geometry} material={material} />
    </group>
  );
}

/** Builds a dark studio with lime, white and violet light panels and uses it for reflections. */
function StudioEnvironment() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);

  useEffect(() => {
    const envScene = new THREE.Scene();
    const disposables: { dispose: () => void }[] = [];

    const room = new THREE.Mesh(
      new THREE.BoxGeometry(24, 24, 24),
      new THREE.MeshBasicMaterial({ color: "#262d3b", side: THREE.BackSide }),
    );
    envScene.add(room);
    disposables.push(room.geometry, room.material as THREE.Material);

    const panel = (
      w: number,
      h: number,
      color: string,
      intensity: number,
      position: [number, number, number],
    ) => {
      const geometry = new THREE.PlaneGeometry(w, h);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...position);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
      disposables.push(geometry, material);
    };

    panel(14, 5, "#ffffff", 4.2, [0, 8, 2]); // key softbox
    panel(1.4, 12, "#c6ff5e", 9, [-7, 0, 1.5]); // lime strip, left
    panel(1.2, 9, "#c6ff5e", 14, [5.5, 1.5, -6]); // lime rim, back right
    panel(1.1, 11, "#ffffff", 7, [7.5, 0, 3]); // white strip, front right
    panel(3.5, 3.5, "#8275ff", 5, [7, -2.5, 4.5]); // violet accent, front right
    panel(12, 4, "#c6ff5e", 1.5, [0, -7, 0]); // faint lime floor bounce
    panel(10, 6, "#7d8aa6", 1.6, [0, 0, 9]); // cool fill behind the camera
    // Horizon lines give the chrome its bands.
    [-3.5, 0.5, 4].forEach((y) =>
      panel(22, 0.45, "#ffffff", 2.4, [0, y, -9.5]),
    );

    const pmrem = new THREE.PMREMGenerator(gl);
    const target = pmrem.fromScene(envScene, 0.03);
    // The canonical react-three-fiber way to install an environment map is assigning it on the scene.
    /* eslint-disable react-hooks/immutability */
    scene.environment = target.texture;

    return () => {
      scene.environment = null;
      /* eslint-enable react-hooks/immutability */
      target.dispose();
      pmrem.dispose();
      disposables.forEach((item) => item.dispose());
    };
  }, [gl, scene]);

  return null;
}

/** Drops the pixel ratio if the device cannot hold ~40fps, then stays there. */
function AdaptiveQuality() {
  const setDpr = useThree((state) => state.setDpr);
  const frames = useRef({ count: 0, total: 0, done: false });

  useFrame((_, delta) => {
    const data = frames.current;
    if (data.done) return;
    if (delta > 0.25) return; // ignore tab-switch gaps
    data.count += 1;
    data.total += delta;
    if (data.count === 90) {
      data.done = true;
      if (data.total / data.count > 0.026) setDpr(1);
    }
  });

  return null;
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  const fired = useRef(false);
  useFrame(() => {
    if (fired.current) return;
    fired.current = true;
    onReady();
  });
  return null;
}

export default function OrbScene({
  lowPower,
  reducedMotion,
  active,
  onReady,
  onFail,
}: OrbSceneProps) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={lowPower ? [1, 1.5] : [1, 1.75]}
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 0, 5.3], fov: 36, near: 0.1, far: 50 }}
      gl={{
        antialias: !lowPower,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.15;
        gl.domElement.addEventListener("webglcontextlost", (event) => {
          event.preventDefault();
          onFail();
        });
      }}
    >
      <StudioEnvironment />
      <Blob lowPower={lowPower} reducedMotion={reducedMotion} />
      <AdaptiveQuality />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
