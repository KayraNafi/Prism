import { cn } from "@/lib/utils";

interface PayoffMatrixProps {
  player1Choice: "cooperate" | "defect" | null;
  player2Choice: "cooperate" | "defect" | null;
  p1Label?: string;
  p2Label?: string;
  showResult?: boolean;
}

export function PayoffMatrix({ 
  player1Choice, 
  player2Choice, 
  p1Label = "YOU", 
  p2Label = "THEM",
  showResult = false 
}: PayoffMatrixProps) {
  
  const getCellClass = (r1: "cooperate" | "defect", r2: "cooperate" | "defect") => {
    const isSelected = player1Choice === r1 && player2Choice === r2;
    return cn(
      "relative flex flex-col items-center justify-center p-4 border-2 border-foreground transition-all duration-300 bg-white",
      isSelected && showResult ? "bg-accent ring-4 ring-accent/50 z-10 scale-105 shadow-retro" : "opacity-90"
    );
  };

  return (
    <div className="relative w-full max-w-md aspect-square p-2">
       {/* Labels outside */}
       <div className="absolute -top-8 left-1/2 -translate-x-1/2 font-black uppercase tracking-widest text-sm">{p2Label}</div>
       <div className="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 font-black uppercase tracking-widest text-sm origin-center">{p1Label}</div>
       
       <div className="grid grid-cols-2 gap-4 h-full w-full">
          {/* Header Row */}
          <div className="absolute -top-6 left-[25%] text-xs font-bold uppercase tracking-wider text-muted-foreground">Cooperate</div>
          <div className="absolute -top-6 left-[75%] text-xs font-bold uppercase tracking-wider text-muted-foreground">Defect</div>
          
          {/* Side Labels */}
          <div className="absolute -left-6 top-[25%] -rotate-90 text-xs font-bold uppercase tracking-wider text-muted-foreground">Cooperate</div>
          <div className="absolute -left-6 top-[75%] -rotate-90 text-xs font-bold uppercase tracking-wider text-muted-foreground">Defect</div>

          {/* Matrix Cells */}
          <div className={getCellClass("cooperate", "cooperate")}>
             <span className="text-3xl font-black text-foreground">-1</span>
             <span className="text-3xl font-black text-muted-foreground/50">-1</span>
          </div>
          <div className={getCellClass("cooperate", "defect")}>
             <span className="text-3xl font-black text-destructive">-5</span>
             <span className="text-3xl font-black text-emerald-500">0</span>
          </div>

          <div className={getCellClass("defect", "cooperate")}>
             <span className="text-3xl font-black text-emerald-500">0</span>
             <span className="text-3xl font-black text-destructive">-5</span>
          </div>
          <div className={getCellClass("defect", "defect")}>
             <span className="text-3xl font-black text-orange-500">-3</span>
             <span className="text-3xl font-black text-orange-500">-3</span>
          </div>
       </div>
    </div>
  );
}
