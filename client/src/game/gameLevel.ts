import { Scene } from "@babylonjs/core/scene";
import type { GameQuestion } from "./types";

export class GameLevel {
  public id: number;
  public name: string;
  public questions: GameQuestion[];
  public completedQuestions: number = 0;
  private scene: Scene;

  constructor(
    scene: Scene,
    id: number,
    name: string,
    questions: GameQuestion[]
  ) {
    this.scene = scene;
    this.id = id;
    this.name = name;
    this.questions = questions;
  }

  public getProgress(): number {
    return (this.completedQuestions / this.questions.length) * 100;
  }

  public isComplete(): boolean {
    return this.completedQuestions === this.questions.length;
  }

  public dispose(): void {
    // Cleanup level resources
  }
}
