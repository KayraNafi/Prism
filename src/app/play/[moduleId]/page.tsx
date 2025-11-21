"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PayoffMatrix } from "@/components/modules/payoff-matrix";
import { ChevronLeft, ChevronRight, HelpCircle, RefreshCcw, Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Mock steps for the demo
const STEPS = [
  {
    id: "intro",
    text: "You have been arrested. The police have separated you from your partner. They offer you a deal.",
    choices: [
      { id: "continue", label: "LISTEN TO THE DEAL" }
    ]
  },
  {
    id: "decision",
    text: "If you both stay silent, you get 1 year. If you betray them and they stay silent, you go free. But if you both betray...",
    choices: [
      { id: "cooperate", label: "COOPERATE (SILENT)" },
      { id: "defect", label: "DEFECT (BETRAY)" }
    ]
  },
  {
    id: "result",
    text: "Outcome revealed.",
    choices: [
      { id: "replay", label: "PLAY AGAIN" }
    ]
  }
];

export default function ModulePlayerPage() {
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0);
  const [userChoice, setUserChoice] = React.useState<"cooperate" | "defect" | null>(null);
  const [opponentChoice, setOpponentChoice] = React.useState<"cooperate" | "defect" | null>(null);
  const [showResult, setShowResult] = React.useState(false);

  const currentStep = STEPS[currentStepIndex];

  const handleChoice = (choiceId: string) => {
    if (choiceId === "continue") {
      setCurrentStepIndex(1);
    } else if (choiceId === "replay") {
      setCurrentStepIndex(0);
      setUserChoice(null);
      setOpponentChoice(null);
      setShowResult(false);
    } else {
      // Simulate decision
      setUserChoice(choiceId as "cooperate" | "defect");
      // Simple opponent logic: Tit for Tat (starts coop) or Random? Let's say they Defect to show the Nash Equilibrium trap.
      const opp = "defect"; 
      setOpponentChoice(opp);
      setShowResult(true);
      setCurrentStepIndex(2);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-background">
      {/* Top Bar */}
      <div className="h-16 border-b-2 border-foreground flex items-center justify-between px-4 lg:px-8 bg-white">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="outline" size="icon" className="rounded-full border-2 border-foreground">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
             <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Module 1.1</span>
             <h1 className="font-black text-xl tracking-tight">The Prisoner's Dilemma</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <div className="flex gap-2">
             {STEPS.map((_, idx) => (
               <div 
                 key={idx} 
                 className={cn(
                   "w-3 h-3 rounded-full border-2 border-foreground transition-colors", 
                   idx === currentStepIndex ? "bg-primary" : "bg-muted"
                 )} 
               />
             ))}
           </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Column: Scenario & Controls */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-12 flex flex-col justify-center max-w-2xl mx-auto lg:mx-0 border-r-2 border-foreground/10 bg-[#fffbf5]">
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-foreground text-background text-xs font-mono font-bold uppercase tracking-widest">
                Scene {currentStepIndex + 1} / 3
              </div>
              <p className="text-2xl md:text-4xl font-bold leading-tight text-foreground">
                {currentStepIndex === 2 && userChoice && opponentChoice ? (
                  <>
                    You chose <span className="text-primary underline decoration-4 underline-offset-4">{userChoice}</span>. 
                    <br/>
                    They chose <span className="text-secondary underline decoration-4 underline-offset-4">{opponentChoice}</span>.
                    <br/><br/>
                    <span className="text-xl text-muted-foreground font-medium block mt-4">
                    {userChoice === "cooperate" && opponentChoice === "defect" && "Result: You get 5 years. They go free. Sucker."}
                    {userChoice === "defect" && opponentChoice === "defect" && "Result: You both get 3 years. Nash Equilibrium."}
                    </span>
                  </>
                ) : (
                  currentStep.text
                )}
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-4">
              {currentStep.choices.map((choice) => (
                <Button 
                  key={choice.id} 
                  size="lg" 
                  onClick={() => handleChoice(choice.id)}
                  variant={choice.id === "defect" ? "secondary" : "default"} 
                  className="h-20 text-xl justify-start px-8 border-2 shadow-retro hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                >
                  {choice.label}
                  <ChevronRight className="ml-auto h-6 w-6" />
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visuals */}
        <div className="flex-1 bg-muted/30 p-6 lg:p-12 flex items-center justify-center relative">
           <div className="w-full max-w-lg space-y-8">
              <div className="flex items-center justify-between">
                 <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent" /> Payoff Matrix
                 </h3>
                 <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground font-bold">
                    <HelpCircle className="h-4 w-4" />
                    Guide
                 </Button>
              </div>
              
              <div className="flex justify-center transform scale-110">
                <PayoffMatrix 
                  player1Choice={userChoice} 
                  player2Choice={opponentChoice} 
                  showResult={showResult}
                />
              </div>

              <div className="p-4 border-2 border-foreground bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl">
                 <p className="text-sm font-medium leading-relaxed">
                    <strong>Strategy Note:</strong> In a single-shot game, "Defect" is dominant because it offers a better payoff regardless of what the other player does.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
