import { Scene } from "@babylonjs/core/scene";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { DynamicTexture } from "@babylonjs/core/Materials/Textures/dynamicTexture";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Color3 } from "@babylonjs/core/Maths/math.color";
import type { GameLevel } from "./gameLevel";
import type { GameQuestion } from "./types";

export class GameUI {
  private scene: Scene;
  private uiElements: any[] = [];
  private currentState: "menu" | "question" | "feedback" | "levelComplete" | "gameComplete" = "menu";

  constructor(scene: Scene) {
    this.scene = scene;
  }

  public showMainMenu(levels: GameLevel[], onLevelSelect: (index: number) => void): void {
    this.clearUI();
    this.currentState = "menu";

    // Create title
    const titlePlane = MeshBuilder.CreatePlane("menuTitle", { size: 25 }, this.scene);
    titlePlane.position = new Vector3(0, 10, -40);

    const titleTexture = new DynamicTexture("menuTitleTexture", 1024);
    const ctx = titleTexture.getContext();

    ctx.fillStyle = "#0A0E27";
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = "#00D9FF";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 984, 984);

    const context = ctx as any;
    context.fillStyle = "#00D9FF";
    context.font = "bold 80px 'Courier New'";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("WINDOWS ADMIN QUEST", 512, 250);

    context.fillStyle = "#FFD60A";
    context.font = "40px 'Roboto Mono'";
    context.fillText("Deviens un administrateur système", 512, 400);

    context.fillStyle = "#FFFFFF";
    context.font = "28px 'Roboto Mono'";
    context.fillText("Sélectionne un niveau pour commencer", 512, 550);

    titleTexture.update();

    const titleMaterial = new StandardMaterial("menuTitleMaterial", this.scene);
    titleMaterial.emissiveTexture = titleTexture;
    titlePlane.material = titleMaterial;
    this.uiElements.push(titlePlane);

    // Create level buttons
    levels.forEach((level, index) => {
      const buttonPlane = MeshBuilder.CreatePlane(`levelButton_${index}`, { size: 8 }, this.scene);
      buttonPlane.position = new Vector3(-10 + index * 10, -15, -40);

      const buttonTexture = new DynamicTexture(`levelButtonTexture_${index}`, 512);
      const btnCtx = buttonTexture.getContext();

      btnCtx.fillStyle = "#0A0E27";
      btnCtx.fillRect(0, 0, 512, 512);

      btnCtx.strokeStyle = "#00D9FF";
      btnCtx.lineWidth = 3;
      btnCtx.strokeRect(10, 10, 492, 492);

      const btnContext = btnCtx as any;
      btnContext.fillStyle = "#00D9FF";
      btnContext.font = "bold 40px 'Courier New'";
      btnContext.textAlign = "center";
      btnContext.textBaseline = "middle";
      btnContext.fillText(`NIVEAU ${level.id}`, 256, 150);

      btnContext.fillStyle = "#FFFFFF";
      btnContext.font = "24px 'Roboto Mono'";
      btnContext.fillText(level.name, 256, 250);

      btnContext.fillStyle = "#FFD60A";
      btnContext.font = "20px 'Roboto Mono'";
      btnContext.fillText(`${level.questions.length} défis`, 256, 350);

      buttonTexture.update();

      const buttonMaterial = new StandardMaterial(`levelButtonMaterial_${index}`, this.scene);
      buttonMaterial.emissiveTexture = buttonTexture;
      buttonPlane.material = buttonMaterial;
      buttonPlane.metadata = { type: "levelButton", index };

      this.uiElements.push(buttonPlane);
    });

    // Setup click handler - only add once
    const handleClick = (pointerInfo: any) => {
      if (pointerInfo.type === 1 && pointerInfo.pickInfo?.hit) {
        const mesh = pointerInfo.pickInfo.pickedMesh;
        if (mesh?.metadata?.type === "levelButton") {
          this.scene.onPointerObservable.removeCallback(handleClick);
          onLevelSelect(mesh.metadata.index);
        }
      }
    };
    this.scene.onPointerObservable.add(handleClick);
  }

  public displayQuestion(question: GameQuestion, currentNum: number, total: number): void {
    this.clearUI();
    this.currentState = "question";

    // Create question container
    const questionPlane = MeshBuilder.CreatePlane("questionPlane", { size: 35 }, this.scene);
    questionPlane.position = new Vector3(0, 0, -40);

    const questionTexture = new DynamicTexture("questionTexture", 1024);
    const ctx = questionTexture.getContext();

    ctx.fillStyle = "#0A0E27";
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = "#FF006E";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 984, 984);

    const context = ctx as any;
    context.fillStyle = "#00D9FF";
    context.font = "bold 36px 'Courier New'";
    context.textAlign = "left";
    context.fillText(`Q${currentNum}/${total}: ${question.title}`, 50, 80);

    context.fillStyle = "#FFFFFF";
    context.font = "24px 'Roboto Mono'";
    context.fillText(question.description, 50, 150);

    // Draw options
    let yPos = 250;
    question.options.forEach((option: string, index: number) => {
      context.fillStyle = "#00D9FF";
      context.font = "20px 'Courier New'";
      context.fillText(`${index + 1}. ${option}`, 50, yPos);
      yPos += 80;
    });

    context.fillStyle = "#FFD60A";
    context.font = "18px 'Roboto Mono'";
    context.fillText("Appuie sur 1-4 ou clique pour répondre", 50, 900);

    questionTexture.update();

    const questionMaterial = new StandardMaterial("questionMaterial", this.scene);
    questionMaterial.emissiveTexture = questionTexture;
    questionPlane.material = questionMaterial;
    this.uiElements.push(questionPlane);
  }

  public showSuccess(message: string): void {
    this.currentState = "feedback";
    console.log("✓ Succès:", message);

    const feedbackPlane = MeshBuilder.CreatePlane("successFeedback", { size: 20 }, this.scene);
    feedbackPlane.position = new Vector3(0, -15, -40);

    const feedbackTexture = new DynamicTexture("successTexture", 512);
    const ctx = feedbackTexture.getContext();

    ctx.fillStyle = "#0A0E27";
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = "#FFD60A";
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 492, 492);

    const context = ctx as any;
    context.fillStyle = "#FFD60A";
    context.font = "bold 50px 'Courier New'";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("✓ CORRECT!", 256, 150);

    context.fillStyle = "#FFFFFF";
    context.font = "20px 'Roboto Mono'";
    context.fillText(message, 256, 300);

    feedbackTexture.update();

    const feedbackMaterial = new StandardMaterial("successMaterial", this.scene);
    feedbackMaterial.emissiveTexture = feedbackTexture;
    feedbackPlane.material = feedbackMaterial;
    this.uiElements.push(feedbackPlane);
  }

  public showError(message: string): void {
    this.currentState = "feedback";
    console.log("✗ Erreur:", message);

    const feedbackPlane = MeshBuilder.CreatePlane("errorFeedback", { size: 20 }, this.scene);
    feedbackPlane.position = new Vector3(0, -15, -40);

    const feedbackTexture = new DynamicTexture("errorTexture", 512);
    const ctx = feedbackTexture.getContext();

    ctx.fillStyle = "#0A0E27";
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = "#FF006E";
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 492, 492);

    const context = ctx as any;
    context.fillStyle = "#FF006E";
    context.font = "bold 50px 'Courier New'";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("✗ INCORRECT", 256, 150);

    context.fillStyle = "#FFFFFF";
    context.font = "20px 'Roboto Mono'";
    context.fillText(message, 256, 300);

    feedbackTexture.update();

    const feedbackMaterial = new StandardMaterial("errorMaterial", this.scene);
    feedbackMaterial.emissiveTexture = feedbackTexture;
    feedbackPlane.material = feedbackMaterial;
    this.uiElements.push(feedbackPlane);
  }

  public showLevelComplete(level: GameLevel, onContinue: () => void): void {
    this.clearUI();
    this.currentState = "levelComplete";

    const completePlane = MeshBuilder.CreatePlane("levelComplete", { size: 30 }, this.scene);
    completePlane.position = new Vector3(0, 0, -40);

    const completeTexture = new DynamicTexture("completeTexture", 1024);
    const ctx = completeTexture.getContext();

    ctx.fillStyle = "#0A0E27";
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = "#FFD60A";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 984, 984);

    const context = ctx as any;
    context.fillStyle = "#FFD60A";
    context.font = "bold 60px 'Courier New'";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("NIVEAU COMPLÉTÉ!", 512, 200);

    context.fillStyle = "#00D9FF";
    context.font = "40px 'Roboto Mono'";
    context.fillText(level.name, 512, 350);

    context.fillStyle = "#FFFFFF";
    context.font = "28px 'Roboto Mono'";
    context.fillText(`${level.completedQuestions}/${level.questions.length} défis réussis`, 512, 500);

    context.fillStyle = "#FFD60A";
    context.font = "24px 'Roboto Mono'";
    context.fillText("Appuie sur ESPACE pour continuer", 512, 750);

    completeTexture.update();

    const completeMaterial = new StandardMaterial("completeMaterial", this.scene);
    completeMaterial.emissiveTexture = completeTexture;
    completePlane.material = completeMaterial;
    this.uiElements.push(completePlane);

    // Setup continue handler
    const handleSpace = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        window.removeEventListener("keydown", handleSpace);
        onContinue();
      }
    };
    window.addEventListener("keydown", handleSpace);
  }

  public showGameComplete(onRestart: () => void): void {
    this.clearUI();
    this.currentState = "gameComplete";

    const gameCompletePlane = MeshBuilder.CreatePlane("gameComplete", { size: 35 }, this.scene);
    gameCompletePlane.position = new Vector3(0, 0, -40);

    const gameCompleteTexture = new DynamicTexture("gameCompleteTexture", 1024);
    const ctx = gameCompleteTexture.getContext();

    ctx.fillStyle = "#0A0E27";
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = "#FFD60A";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 984, 984);

    const context = ctx as any;
    context.fillStyle = "#FFD60A";
    context.font = "bold 70px 'Courier New'";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("JEU COMPLÉTÉ!", 512, 200);

    context.fillStyle = "#00D9FF";
    context.font = "48px 'Roboto Mono'";
    context.fillText("👑 ADMINISTRATEUR CERTIFIÉ 👑", 512, 350);

    context.fillStyle = "#FFFFFF";
    context.font = "32px 'Roboto Mono'";
    context.fillText("Tu as maîtrisé tous les niveaux!", 512, 500);

    context.fillStyle = "#FFD60A";
    context.font = "24px 'Roboto Mono'";
    context.fillText("Appuie sur ESPACE pour recommencer", 512, 750);

    gameCompleteTexture.update();

    const gameCompleteMaterial = new StandardMaterial("gameCompleteMaterial", this.scene);
    gameCompleteMaterial.emissiveTexture = gameCompleteTexture;
    gameCompletePlane.material = gameCompleteMaterial;
    this.uiElements.push(gameCompletePlane);

    // Setup restart handler
    const handleSpace = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        window.removeEventListener("keydown", handleSpace);
        onRestart();
      }
    };
    window.addEventListener("keydown", handleSpace);
  }

  private clearUI(): void {
    this.uiElements.forEach((element) => {
      element.dispose();
    });
    this.uiElements = [];
  }

  public dispose(): void {
    this.clearUI();
  }
}
