import React, { useEffect, useRef } from "react";
import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { createGameScene } from "@/game/scene";

export interface GameHandle {
  scene: Scene;
  dispose: () => void;
}

export const GameCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const sceneRef = useRef<GameHandle | null>(null);
  const initRef = useRef(false);

  useEffect(() => {
    if (initRef.current) return; // Guard against React 19 StrictMode double-mount
    initRef.current = true;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Initialize Babylon Engine
    const engine = new Engine(canvas, true, {
      preserveDrawingBuffer: true,
      stencil: true,
    });
    engineRef.current = engine;

  // Create game scene
  createGameScene(engine, canvas).then((gameHandle) => {
    sceneRef.current = gameHandle;
    const gameWorld = (gameHandle as any).gameWorld;

    // Render loop
    engine.runRenderLoop(() => {
      if (gameWorld) {
        gameWorld.update(16);
      }
      gameHandle.scene.render();
    });
  });

    // Handle window resize
    const handleResize = () => {
      engine.resize();
    };
    window.addEventListener("resize", handleResize);

    // Cleanup on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
      if (sceneRef.current) {
        sceneRef.current.dispose();
      }
      if (engineRef.current) {
        engineRef.current.dispose();
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ display: "block" }}
    />
  );
};

export default GameCanvas;
