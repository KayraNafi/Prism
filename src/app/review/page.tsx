"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// Mock Review Data
const CARDS = [
  {
    id: 1,
    question: "In the Prisoner's Dilemma, what is the Nash Equilibrium?",
    answer: "Both players Defecting (-3, -3). Neither player can improve their payoff by unilaterally changing their strategy.",
    context: "Game Theory"
  },
  {
    id: 2,
    question: "What is 'Loss Aversion'?",
    answer: "The tendency to prefer avoiding losses to acquiring equivalent gains. The pain of losing is psychologically about twice as powerful as the pleasure of gaining.",
    context: "Cognitive Biases"
  }
];

export default function ReviewPage() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isFlipped, setIsFlipped] = React.useState(false);
  const [isFinished, setIsFinished] = React.useState(false);

  const currentCard = CARDS[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < CARDS.length - 1) {
      setTimeout(() => setCurrentIndex(prev => prev + 1), 200);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="container max-w-md py-24 flex flex-col items-center text-center space-y-8">
        <div className="h-32 w-32 bg-emerald-100 rounded-full border-2 border-foreground flex items-center justify-center text-emerald-600 shadow-retro animate-bounce">
          <CheckCircle className="h-16 w-16" />
        </div>
        <div className="space-y-2">
            <h1 className="text-4xl font-black uppercase tracking-tighter">Session Complete</h1>
            <p className="text-muted-foreground font-medium text-lg">Streak maintained. +50 XP</p>
        </div>
        <Link href="/dashboard" className="w-full">
          <Button size="lg" variant="default" className="w-full h-14 text-lg">Return to Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-12 space-y-8">
      <div className="flex items-center justify-between">
        <Link href="/dashboard" className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Hub
        </Link>
        <span className="px-3 py-1 bg-foreground text-background text-xs font-mono font-bold rounded-full">
           {currentIndex + 1} / {CARDS.length}
        </span>
      </div>

      <div className="relative h-[450px] perspective-1000 group">
        <motion.div 
          className="w-full h-full relative preserve-3d cursor-pointer"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.4, type: "spring", stiffness: 260, damping: 20 }}
          onClick={() => !isFlipped && setIsFlipped(true)}
        >
          {/* Front */}
          <Card className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-12 text-center border-2 border-foreground shadow-retro bg-white group-hover:-translate-y-1 group-hover:shadow-[8px_8px_0px_0px_var(--color-foreground)] transition-all">
             <div className="absolute top-8 inline-block px-3 py-1 bg-accent/20 text-accent-foreground text-xs font-bold uppercase tracking-widest border border-accent-foreground/20 rounded-full">
                {currentCard.context}
             </div>
             <h2 className="text-3xl md:text-4xl font-bold leading-tight">{currentCard.question}</h2>
             <div className="absolute bottom-8 text-sm font-bold text-muted-foreground uppercase tracking-widest opacity-50">
               Tap to Reveal
             </div>
          </Card>

          {/* Back */}
          <Card className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col items-center justify-center p-12 text-center border-2 border-foreground shadow-retro bg-[#fffbf5]">
             <div className="absolute top-8 text-xs font-black uppercase tracking-widest text-muted-foreground">Answer</div>
             <p className="text-xl md:text-2xl font-medium leading-relaxed text-foreground/90">{currentCard.answer}</p>
          </Card>
        </motion.div>
      </div>

      <div className="flex justify-center gap-4 min-h-[80px]">
        {!isFlipped ? (
          <Button size="lg" className="w-full max-w-xs h-16 text-xl font-black shadow-retro" onClick={() => setIsFlipped(true)}>
             SHOW ANSWER
          </Button>
        ) : (
          <div className="grid grid-cols-4 gap-3 w-full">
             <Button variant="secondary" className="h-16 flex-col gap-1 bg-red-100 text-red-700 border-red-200 hover:bg-red-200 hover:border-red-300" onClick={handleNext}>
               <span className="text-xs uppercase font-bold opacity-70">Forgot</span>
               <span className="text-lg font-black">Again</span>
             </Button>
             <Button variant="secondary" className="h-16 flex-col gap-1 bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-200 hover:border-orange-300" onClick={handleNext}>
               <span className="text-xs uppercase font-bold opacity-70">Hard</span>
               <span className="text-lg font-black">3d</span>
             </Button>
             <Button variant="secondary" className="h-16 flex-col gap-1 bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200 hover:border-blue-300" onClick={handleNext}>
               <span className="text-xs uppercase font-bold opacity-70">Good</span>
               <span className="text-lg font-black">1w</span>
             </Button>
             <Button variant="secondary" className="h-16 flex-col gap-1 bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200 hover:border-emerald-300" onClick={handleNext}>
               <span className="text-xs uppercase font-bold opacity-70">Easy</span>
               <span className="text-lg font-black">1m</span>
             </Button>
          </div>
        )}
      </div>
    </div>
  );
}
