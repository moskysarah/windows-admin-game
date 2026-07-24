import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface Question {
  id: number;
  title: string;
  description: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Level {
  id: number;
  name: string;
  questions: Question[];
}

const LEVELS: Level[] = [
  {
    id: 1,
    name: "Support Technique",
    questions: [
      {
        id: 1,
        title: "Créer un utilisateur Windows",
        description: "Crée un nouvel utilisateur local avec les permissions appropriées",
        options: [
          "Panneau de configuration > Comptes utilisateurs",
          "Paramètres > Comptes > Autres utilisateurs",
          "Services > Gestion des utilisateurs",
          "PowerShell > New-LocalUser",
        ],
        correct: 1,
        explanation: "La méthode recommandée est Paramètres > Comptes > Autres utilisateurs pour créer un utilisateur local.",
      },
      {
        id: 2,
        title: "Modifier les permissions de fichier",
        description: "Donne à un utilisateur l'accès à un dossier",
        options: [
          "Clic droit > Propriétés > Sécurité > Modifier",
          "Clic droit > Partage",
          "Panneau de configuration > Système",
          "Invite de commande > attrib",
        ],
        correct: 0,
        explanation: "Utilise Propriétés > Sécurité > Modifier pour gérer les permissions NTFS.",
      },
      {
        id: 3,
        title: "Réinitialiser un mot de passe utilisateur",
        description: "Aide un utilisateur qui a oublié son mot de passe",
        options: [
          "Paramètres > Comptes > Options de connexion > Réinitialiser",
          "Invite de commande > net user",
          "Panneau de configuration > Outils d'administration",
          "Services > Gestion des utilisateurs",
        ],
        correct: 0,
        explanation: "Utilise Paramètres > Comptes > Options de connexion pour réinitialiser le mot de passe.",
      },
    ],
  },
  {
    id: 2,
    name: "Admin Junior",
    questions: [
      {
        id: 1,
        title: "Exécuter une commande PowerShell",
        description: "Lance PowerShell avec les droits administrateur",
        options: [
          "Clic droit sur PowerShell > Exécuter en tant qu'administrateur",
          "Démarrer > PowerShell",
          "Cmd > powershell",
          "Paramètres > Applications",
        ],
        correct: 0,
        explanation: "Toujours exécuter PowerShell en tant qu'administrateur pour les tâches système.",
      },
      {
        id: 2,
        title: "Gérer les services Windows",
        description: "Arrête et redémarre un service",
        options: [
          "services.msc",
          "Panneau de configuration > Services",
          "Paramètres > Services",
          "PowerShell > Get-Service",
        ],
        correct: 0,
        explanation: "Utilise services.msc pour accéder à la console de gestion des services.",
      },
      {
        id: 3,
        title: "Vérifier les logs système",
        description: "Accède aux événements système pour diagnostiquer les problèmes",
        options: [
          "Observateur d'événements (eventvwr.msc)",
          "Panneau de configuration > Système",
          "Paramètres > Système > À propos",
          "Services > Logs",
        ],
        correct: 0,
        explanation: "L'Observateur d'événements (eventvwr.msc) affiche tous les événements système.",
      },
    ],
  },
  {
    id: 3,
    name: "Admin Senior",
    questions: [
      {
        id: 1,
        title: "Configurer Active Directory",
        description: "Ajoute un ordinateur au domaine",
        options: [
          "Paramètres > Système > À propos > Renommer ce PC",
          "Panneau de configuration > Système > Paramètres avancés",
          "PowerShell > Add-Computer -DomainName",
          "Services > Active Directory",
        ],
        correct: 2,
        explanation: "Utilise PowerShell ou Paramètres système pour joindre un domaine Active Directory.",
      },
      {
        id: 2,
        title: "Implémenter la sécurité avancée",
        description: "Configure le pare-feu Windows",
        options: [
          "Pare-feu Windows Defender",
          "Panneau de configuration > Sécurité",
          "Paramètres > Confidentialité",
          "Services > Sécurité",
        ],
        correct: 0,
        explanation: "Utilise le Pare-feu Windows Defender pour gérer les règles de sécurité.",
      },
      {
        id: 3,
        title: "Gérer les stratégies de groupe",
        description: "Configure les GPO pour les ordinateurs du domaine",
        options: [
          "gpEdit.msc",
          "Panneau de configuration > Stratégies",
          "Paramètres > Groupe",
          "Services > Stratégies",
        ],
        correct: 0,
        explanation: "Utilise gpEdit.msc pour gérer les stratégies de groupe locales.",
      },
    ],
  },
];

export default function Game() {
  const [gameState, setGameState] = useState<"menu" | "playing" | "levelComplete" | "gameComplete">("menu");
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [completedLevels, setCompletedLevels] = useState<boolean[]>([false, false, false]);
  const [levelScores, setLevelScores] = useState<number[]>([0, 0, 0]);

  // Keyboard support
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameState === "playing" && !showFeedback) {
        const key = parseInt(e.key);
        if (key >= 1 && key <= 4) {
          handleSelectAnswer(key - 1);
        }
      } else if ((gameState === "levelComplete" || gameState === "gameComplete") && e.code === "Space") {
        e.preventDefault();
        if (gameState === "levelComplete") {
          handleNextLevel();
        } else {
          handleRestart();
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [gameState, showFeedback, currentQuestionIndex, currentLevelIndex]);

  const currentLevel = LEVELS[currentLevelIndex];
  const currentQuestion = currentLevel.questions[currentQuestionIndex];
  const levelProgress = ((currentQuestionIndex + 1) / currentLevel.questions.length) * 100;

  const handleStartLevel = (levelIndex: number) => {
    setCurrentLevelIndex(levelIndex);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setGameState("playing");
  };

  const handleSelectAnswer = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
    const correct = index === currentQuestion.correct;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setLevelScores((prev) => {
        const newScores = [...prev];
        newScores[currentLevelIndex]++;
        return newScores;
      });
    }

    setTimeout(() => {
      if (currentQuestionIndex < currentLevel.questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        // Level complete
        setCompletedLevels((prev) => {
          const newCompleted = [...prev];
          newCompleted[currentLevelIndex] = true;
          return newCompleted;
        });
        setGameState("levelComplete");
      }
    }, 2000);
  };

  // Expose handleSelectAnswer for keyboard
  (window as any).handleSelectAnswer = handleSelectAnswer;

  const handleNextLevel = () => {
    if (currentLevelIndex < LEVELS.length - 1) {
      handleStartLevel(currentLevelIndex + 1);
    } else {
      setGameState("gameComplete");
    }
  };

  // Expose handleNextLevel for keyboard
  (window as any).handleNextLevel = handleNextLevel;

  const handleRestart = () => {
    setGameState("menu");
    setCurrentLevelIndex(0);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setCompletedLevels([false, false, false]);
    setLevelScores([0, 0, 0]);
  };

  // Expose handleRestart for keyboard
  (window as any).handleRestart = handleRestart;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0E27] via-[#1a2f4a] to-[#0A0E27] text-white font-mono overflow-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(0,217,255,.05)_25%,rgba(0,217,255,.05)_26%,transparent_27%,transparent_74%,rgba(0,217,255,.05)_75%,rgba(0,217,255,.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(0,217,255,.05)_25%,rgba(0,217,255,.05)_26%,transparent_27%,transparent_74%,rgba(0,217,255,.05)_75%,rgba(0,217,255,.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        {gameState === "menu" && (
          <div className="w-full max-w-4xl">
            {/* Title */}
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-6xl font-bold mb-4 text-[#00D9FF] drop-shadow-[0_0_20px_rgba(0,217,255,0.5)]">
                WINDOWS ADMIN QUEST
              </h1>
              <p className="text-2xl text-[#FFD60A] mb-2">Deviens un administrateur système</p>
              <p className="text-lg text-gray-400">Sélectionne un niveau pour commencer</p>
            </div>

            {/* Level cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {LEVELS.map((level, index) => (
                <Card
                  key={level.id}
                  className="bg-[#1E293B] border-2 border-[#00D9FF] hover:border-[#FFD60A] hover:shadow-[0_0_20px_rgba(0,217,255,0.3)] transition-all cursor-pointer transform hover:scale-105 overflow-hidden"
                  onClick={() => handleStartLevel(index)}
                >
                  <div className="p-6">
                    <div className="text-center mb-4">
                      <div className="text-4xl font-bold text-[#00D9FF] mb-2">NIVEAU {level.id}</div>
                      <h2 className="text-2xl font-bold text-white mb-2">{level.name}</h2>
                      <p className="text-sm text-gray-400">{level.questions.length} défis</p>
                    </div>

                    {completedLevels[index] && (
                      <div className="text-center">
                        <div className="text-3xl mb-2">✓</div>
                        <p className="text-[#FFD60A] text-sm font-bold">
                          {levelScores[index]}/{level.questions.length} réussis
                        </p>
                      </div>
                    )}

                    <Button
                      className="w-full mt-4 bg-[#00D9FF] text-[#0A0E27] hover:bg-[#FFD60A] font-bold"
                      onClick={() => handleStartLevel(index)}
                    >
                      {completedLevels[index] ? "REJOUER" : "COMMENCER"}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {gameState === "playing" && (
          <div className="w-full max-w-2xl">
            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <span className="text-[#00D9FF]">
                  Question {currentQuestionIndex + 1}/{currentLevel.questions.length}
                </span>
                <span className="text-[#FFD60A]">{currentLevel.name}</span>
              </div>
              <Progress value={levelProgress} className="bg-[#1E293B] h-2" />
            </div>

            {/* Question card */}
            <Card className="bg-[#1E293B] border-2 border-[#FF006E] p-8 mb-8">
              <h2 className="text-3xl font-bold text-[#00D9FF] mb-4">{currentQuestion.title}</h2>
              <p className="text-lg text-gray-300 mb-8">{currentQuestion.description}</p>

              {/* Answer options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={showFeedback}
                    className={`w-full text-left justify-start p-4 h-auto text-base transition-all ${
                      selectedAnswer === index
                        ? isCorrect
                          ? "bg-[#FFD60A] text-[#0A0E27] border-2 border-[#FFD60A]"
                          : "bg-[#FF006E] text-white border-2 border-[#FF006E]"
                        : "bg-[#0A0E27] text-white border-2 border-[#00D9FF] hover:border-[#FFD60A] hover:bg-[#0A0E27]/80"
                    }`}
                  >
                    <span className="font-bold mr-3">{index + 1}.</span>
                    <span>{option}</span>
                  </Button>
                ))}
              </div>

              {/* Feedback */}
              {showFeedback && (
                <div
                  className={`mt-8 p-4 rounded border-2 ${
                    isCorrect
                      ? "bg-[#FFD60A]/10 border-[#FFD60A] text-[#FFD60A]"
                      : "bg-[#FF006E]/10 border-[#FF006E] text-[#FF006E]"
                  }`}
                >
                  <p className="font-bold mb-2">{isCorrect ? "✓ CORRECT!" : "✗ INCORRECT"}</p>
                  <p className="text-sm">{currentQuestion.explanation}</p>
                </div>
              )}
            </Card>

            {/* Keyboard hint */}
            <p className="text-center text-gray-500 text-sm">Appuie sur 1-4 ou clique pour répondre</p>
          </div>
        )}

        {gameState === "levelComplete" && (
          <div className="w-full max-w-2xl text-center">
            <Card className="bg-[#1E293B] border-2 border-[#FFD60A] p-12">
              <div className="text-6xl mb-6">✓</div>
              <h2 className="text-4xl font-bold text-[#FFD60A] mb-4">NIVEAU COMPLÉTÉ!</h2>
              <p className="text-2xl text-[#00D9FF] mb-2">{currentLevel.name}</p>
              <p className="text-xl text-gray-300 mb-8">
                {levelScores[currentLevelIndex]}/{currentLevel.questions.length} défis réussis
              </p>

              <Button
                onClick={handleNextLevel}
                className="w-full bg-[#00D9FF] text-[#0A0E27] hover:bg-[#FFD60A] font-bold text-lg py-6"
              >
                {currentLevelIndex < LEVELS.length - 1 ? "NIVEAU SUIVANT" : "VOIR LES RÉSULTATS"}
              </Button>
            </Card>
          </div>
        )}

        {gameState === "gameComplete" && (
          <div className="w-full max-w-2xl text-center">
            <Card className="bg-[#1E293B] border-2 border-[#FFD60A] p-12">
              <div className="text-6xl mb-6">👑</div>
              <h2 className="text-4xl font-bold text-[#FFD60A] mb-4">JEU COMPLÉTÉ!</h2>
              <p className="text-2xl text-[#00D9FF] mb-2">ADMINISTRATEUR CERTIFIÉ</p>
              <p className="text-xl text-gray-300 mb-8">Tu as maîtrisé tous les niveaux!</p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {LEVELS.map((level, index) => (
                  <div key={level.id} className="bg-[#0A0E27] p-4 rounded border border-[#00D9FF]">
                    <p className="text-sm text-gray-400 mb-1">{level.name}</p>
                    <p className="text-2xl font-bold text-[#FFD60A]">
                      {levelScores[index]}/{level.questions.length}
                    </p>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleRestart}
                className="w-full bg-[#00D9FF] text-[#0A0E27] hover:bg-[#FFD60A] font-bold text-lg py-6"
              >
                RECOMMENCER
              </Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
