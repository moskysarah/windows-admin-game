import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Color3, Color4 } from "@babylonjs/core/Maths/math.color";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { PointLight } from "@babylonjs/core/Lights/pointLight";
import { Camera } from "@babylonjs/core/Cameras/camera";
import { UniversalCamera } from "@babylonjs/core/Cameras/universalCamera";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { DynamicTexture } from "@babylonjs/core/Materials/Textures/dynamicTexture";
import { GameWorld } from "./gameWorld";

export interface GameHandle {
  scene: Scene;
  gameWorld: any;
  dispose: () => void;
}

export async function createGameScene(
  engine: Engine,
  canvas: HTMLCanvasElement
): Promise<GameHandle> {
  const scene = new Scene(engine);
  scene.clearColor = new Color4(0.04, 0.055, 0.15, 1); // #0A0E27

  // Camera setup
  const camera = new UniversalCamera("camera", new Vector3(0, 0, -50));
  camera.attachControl(canvas, true);
  camera.inertia = 0.7;
  camera.angularSensibility = 1000;

  // Lighting
  const ambientLight = new HemisphericLight("ambient", new Vector3(0, 1, 0));
  ambientLight.intensity = 0.6;
  ambientLight.diffuse = new Color3(0, 0.85, 1); // Cyan tint

  const pointLight = new PointLight("pointLight", new Vector3(0, 20, -30));
  pointLight.intensity = 0.8;
  pointLight.range = 200;
  pointLight.diffuse = new Color3(1, 0, 0.43); // Magenta

  // Create background grid
  createBackgroundGrid(scene);

  // Initialize game world
  const gameWorld = new GameWorld(scene, canvas);
  gameWorld.initialize();

  // Setup render loop update
  let lastTime = Date.now();
  const updateGameWorld = () => {
    const now = Date.now();
    const deltaTime = now - lastTime;
    lastTime = now;
    gameWorld.update(deltaTime);
    requestAnimationFrame(updateGameWorld);
  };
  updateGameWorld();

  // Handle demo mode for screenshots
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has("demo")) {
    gameWorld.runDemo();
  }

  return {
    scene,
    gameWorld: gameWorld as any,
    dispose: () => {
      gameWorld.dispose();
      scene.dispose();
    },
  };
}

function createBackgroundGrid(scene: Scene): void {
  // Create a plane with grid texture
  const gridPlane = MeshBuilder.CreatePlane("grid", { size: 200 }, scene);
  gridPlane.position.z = 50;

  const gridTexture = new DynamicTexture("gridTexture", 512);
  const ctx = gridTexture.getContext();

  // Draw grid pattern
  ctx.fillStyle = "#0A0E27";
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = "#00D9FF";
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.3;

  // Draw grid lines
  for (let i = 0; i < 512; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  gridTexture.update();

  const gridMaterial = new StandardMaterial("gridMaterial", scene);
  gridMaterial.emissiveTexture = gridTexture;
  gridMaterial.backFaceCulling = false;
  gridPlane.material = gridMaterial;
}
