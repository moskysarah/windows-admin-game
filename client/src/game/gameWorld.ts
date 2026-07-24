import { Scene } from "@babylonjs/core/scene";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Color3 } from "@babylonjs/core/Maths/math.color";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { DynamicTexture } from "@babylonjs/core/Materials/Textures/dynamicTexture";
import { GameLevel } from "./gameLevel";
import { GameUI } from "./gameUI";
import { InputManager } from "./inputManager";
import { ParticleSystem } from "./particleSystem";

export class GameWorld {
  private scene: Scene;
  private canvas: HTMLCanvasElement;
  private levels: GameLevel[] = [];
  private currentLevelIndex: number = 0;
  private currentQuestionIndex: number = 0;
  private ui: GameUI;
  private inputManager: InputManager;
  private particleSystem: ParticleSystem;
  private demoMode: boolean = false;
  private demoTimer: number = 0;
  private gameState: "menu" | "playing" | "levelComplete" | "gameComplete" =
    "menu";

  constructor(scene: Scene, canvas: HTMLCanvasElement) {
    this.scene = scene;
    this.canvas = canvas;
    this.ui = new GameUI(scene);
    this.inputManager = new InputManager(scene);
    this.particleSystem = new ParticleSystem(scene);

    // Setup input handler
    this.inputManager.onAnswerSelect((index) => {
      this.submitAnswer(index);
    });
  }

  public initialize(): void {
    // Initialize game levels with comprehensive content
    this.levels = [
      new GameLevel(this.scene, 1, "Support Technique", [
        {
          id: 1,
          title: "Créer un utilisateur Windows",
          description: "Crée un nouvel utilisateur local avec les permissions appropriées",
          type: "quiz",
          options: [
            "Panneau de configuration > Comptes utilisateurs",
            "Paramètres > Comptes > Autres utilisateurs",
            "Services > Gestion des utilisateurs",
            "PowerShell > New-LocalUser",
          ],
          correct: 1,
          explanation:
            "La méthode recommandée est Paramètres > Comptes > Autres utilisateurs pour créer un utilisateur local.",
        },
        {
          id: 2,
          title: "Modifier les permissions de fichier",
          description: "Donne à un utilisateur l'accès à un dossier",
          type: "quiz",
          options: [
            "Clic droit > Propriétés > Sécurité > Modifier",
            "Clic droit > Partage",
            "Panneau de configuration > Système",
            "Invite de commande > attrib",
          ],
          correct: 0,
          explanation:
            "Utilise Propriétés > Sécurité > Modifier pour gérer les permissions NTFS.",
        },
        {
          id: 3,
          title: "Réinitialiser un mot de passe utilisateur",
          description: "Aide un utilisateur qui a oublié son mot de passe",
          type: "quiz",
          options: [
            "Paramètres > Comptes > Options de connexion > Réinitialiser",
            "Invite de commande > net user",
            "Panneau de configuration > Outils d'administration",
            "Services > Gestion des utilisateurs",
          ],
          correct: 0,
          explanation:
            "Utilise Paramètres > Comptes > Options de connexion pour réinitialiser le mot de passe.",
        },
      ]),
      new GameLevel(this.scene, 2, "Admin Junior", [
        {
          id: 1,
          title: "Exécuter une commande PowerShell",
          description: "Lance PowerShell avec les droits administrateur",
          type: "quiz",
          options: [
            "Clic droit sur PowerShell > Exécuter en tant qu'administrateur",
            "Démarrer > PowerShell",
            "Cmd > powershell",
            "Paramètres > Applications",
          ],
          correct: 0,
          explanation:
            "Toujours exécuter PowerShell en tant qu'administrateur pour les tâches système.",
        },
        {
          id: 2,
          title: "Gérer les services Windows",
          description: "Arrête et redémarre un service",
          type: "quiz",
          options: [
            "services.msc",
            "Panneau de configuration > Services",
            "Paramètres > Services",
            "PowerShell > Get-Service",
          ],
          correct: 0,
          explanation:
            "Utilise services.msc pour accéder à la console de gestion des services.",
        },
        {
          id: 3,
          title: "Vérifier les logs système",
          description: "Accède aux événements système pour diagnostiquer les problèmes",
          type: "quiz",
          options: [
            "Observateur d'événements (eventvwr.msc)",
            "Panneau de configuration > Système",
            "Paramètres > Système > À propos",
            "Services > Logs",
          ],
          correct: 0,
          explanation:
            "L'Observateur d'événements (eventvwr.msc) affiche tous les événements système.",
        },
      ]),
      new GameLevel(this.scene, 3, "Admin Senior", [
        {
          id: 1,
          title: "Configurer Active Directory",
          description: "Ajoute un ordinateur au domaine",
          type: "quiz",
          options: [
            "Paramètres > Système > À propos > Renommer ce PC",
            "Panneau de configuration > Système > Paramètres avancés",
            "PowerShell > Add-Computer -DomainName",
            "Services > Active Directory",
          ],
          correct: 2,
          explanation:
            "Utilise PowerShell ou Paramètres système pour joindre un domaine Active Directory.",
        },
        {
          id: 2,
          title: "Implémenter la sécurité avancée",
          description: "Configure le pare-feu Windows",
          type: "quiz",
          options: [
            "Pare-feu Windows Defender",
            "Panneau de configuration > Sécurité",
            "Paramètres > Confidentialité",
            "Services > Sécurité",
          ],
          correct: 0,
          explanation:
            "Utilise le Pare-feu Windows Defender pour gérer les règles de sécurité.",
        },
        {
          id: 3,
          title: "Gérer les stratégies de groupe",
          description: "Configure les GPO pour les ordinateurs du domaine",
          type: "quiz",
          options: [
            "gpEdit.msc",
            "Panneau de configuration > Stratégies",
            "Paramètres > Groupe",
            "Services > Stratégies",
          ],
          correct: 0,
          explanation:
            "Utilise gpEdit.msc pour gérer les stratégies de groupe locales.",
        },
      ]),
    ];

    // Display main menu
    this.showMainMenu();
  }

  private showMainMenu(): void {
    this.gameState = "menu";
    this.ui.showMainMenu(this.levels, (levelIndex) => {
      this.startLevel(levelIndex);
    });
  }

  public startLevel(index: number): void {
    if (index < 0 || index >= this.levels.length) return;
    this.currentLevelIndex = index;
    this.currentQuestionIndex = 0;
    this.gameState = "playing";
    this.displayQuestion();
  }

  private displayQuestion(): void {
    const level = this.levels[this.currentLevelIndex];
    if (this.currentQuestionIndex >= level.questions.length) {
      this.completeLevelSuccess();
      return;
    }

    const question = level.questions[this.currentQuestionIndex];
    this.ui.displayQuestion(question, this.currentQuestionIndex + 1, level.questions.length);
  }

  public submitAnswer(selectedIndex: number): void {
    const level = this.levels[this.currentLevelIndex];
    const question = level.questions[this.currentQuestionIndex];

    if (!question) return;

    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) {
      this.particleSystem.createSuccessParticles(new Vector3(0, 0, -40));
      this.ui.showSuccess(question.explanation);
      level.completedQuestions++;
    } else {
      this.particleSystem.createErrorFlash(new Vector3(0, 0, -40));
      this.ui.showError(question.explanation);
    }

    // Move to next question after delay
    setTimeout(() => {
      this.currentQuestionIndex++;
      this.displayQuestion();
    }, 2000);
  }

  private completeLevelSuccess(): void {
    this.gameState = "levelComplete";
    const level = this.levels[this.currentLevelIndex];
    this.ui.showLevelComplete(level, () => {
      if (this.currentLevelIndex < this.levels.length - 1) {
        this.startLevel(this.currentLevelIndex + 1);
      } else {
        this.completeGame();
      }
    });
  }

  private completeGame(): void {
    this.gameState = "gameComplete";
    this.ui.showGameComplete(() => {
      this.showMainMenu();
    });
  }

  public runDemo(): void {
    this.demoMode = true;
    this.demoTimer = 0;
    this.startLevel(0);
  }

  public update(deltaTime: number): void {
    if (this.demoMode && this.gameState === "playing") {
      this.demoTimer += deltaTime;

      // Auto-answer every 3 seconds
      if (this.demoTimer > 3000) {
        const level = this.levels[this.currentLevelIndex];
        const question = level.questions[this.currentQuestionIndex];
        if (question) {
          this.submitAnswer(Math.floor(Math.random() * question.options.length));
        }
        this.demoTimer = 0;
      }
    }
  }

  public dispose(): void {
    this.levels.forEach((level) => level.dispose());
    this.ui.dispose();
    this.inputManager.dispose();
    this.particleSystem.dispose();
  }
}
