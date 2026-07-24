import { Scene } from "@babylonjs/core/scene";

export class InputManager {
  private scene: Scene;
  private selectedAnswer: number | null = null;
  private onAnswerSelected: ((index: number) => void) | null = null;

  constructor(scene: Scene) {
    this.scene = scene;
    this.setupInputListeners();
  }

  private setupInputListeners(): void {
    // Keyboard input for answer selection (1-4)
    window.addEventListener("keydown", (event) => {
      const key = parseInt(event.key);
      if (key >= 1 && key <= 4) {
        this.selectAnswer(key - 1);
      }
    });

    // Mouse click detection
    this.scene.onPointerObservable.add((pointerInfo) => {
      if (pointerInfo.type === 1) {
        // Pointer down
        const pickResult = this.scene.pick(
          this.scene.pointerX,
          this.scene.pointerY
        );
        if (pickResult && pickResult.hit) {
          this.handleMeshClick(pickResult.pickedMesh?.name || "");
        }
      }
    });
  }

  private handleMeshClick(meshName: string): void {
    // Parse answer from mesh name (e.g., "answer_0", "answer_1", etc.)
    if (meshName.startsWith("answer_")) {
      const index = parseInt(meshName.split("_")[1]);
      this.selectAnswer(index);
    }
  }

  public selectAnswer(index: number): void {
    this.selectedAnswer = index;
    if (this.onAnswerSelected) {
      this.onAnswerSelected(index);
    }
  }

  public onAnswerSelect(callback: (index: number) => void): void {
    this.onAnswerSelected = callback;
  }

  public dispose(): void {
    // Cleanup listeners
  }
}
