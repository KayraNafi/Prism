import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Clock, Flame, GraduationCap, Play, RotateCcw, Trophy, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="container px-4 py-6 md:py-10 lg:py-12 space-y-6 md:space-y-8 lg:space-y-10">
      {/* Header / Stats Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 md:gap-6 border-b-2 border-border pb-6 md:pb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-1 md:mb-2">HELLO, GUEST.</h1>
          <p className="text-muted-foreground font-medium text-sm sm:text-base md:text-lg">You're on a 3-day streak. Ready to learn?</p>
        </div>
        <div className="flex items-center gap-3 md:gap-4 w-full sm:w-auto">
          <div className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-card border-2 border-border shadow-[2px_2px_0px_0px_var(--color-border)] flex-1 sm:flex-initial justify-center">
            <Flame className="h-4 w-4 md:h-5 md:w-5 text-orange-500 fill-orange-500" />
            <span className="font-black text-base md:text-lg">3</span>
          </div>
          <div className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-card border-2 border-border shadow-[2px_2px_0px_0px_var(--color-border)] flex-1 sm:flex-initial justify-center">
            <Trophy className="h-4 w-4 md:h-5 md:w-5 text-yellow-500 fill-yellow-500" />
            <span className="font-black text-sm md:text-base lg:text-lg whitespace-nowrap">1,250 XP</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main Content - Left Column (Tracks) */}
        <div className="lg:col-span-2 space-y-6 md:space-y-8 lg:space-y-10">
          
          {/* Continue Playing */}
          <section>
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <h2 className="text-xl md:text-2xl font-bold uppercase tracking-tight flex items-center gap-2">
                <Play className="fill-current w-5 h-5 md:w-6 md:h-6" /> Up Next
              </h2>
            </div>
            <div className="relative group">
               <div className="absolute inset-0 bg-foreground translate-x-1 translate-y-1 md:translate-x-2 md:translate-y-2 rounded-xl" />
               <Card className="relative border-2 border-foreground bg-card hover:-translate-y-0.5 hover:-translate-x-0.5 md:hover:-translate-y-1 md:hover:-translate-x-1 transition-transform duration-200">
                <CardHeader className="pb-3 md:pb-4 p-4 md:p-6">
                  <div className="flex justify-between items-start gap-3">
                    <div className="space-y-1 md:space-y-2">
                      <div className="inline-block px-2 py-1 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider border border-foreground rounded-sm">
                        Game Theory
                      </div>
                      <CardTitle className="text-xl sm:text-2xl md:text-3xl">The Prisoner's Dilemma</CardTitle>
                      <CardDescription className="text-sm md:text-base">Intermediate • 15 min</CardDescription>
                    </div>
                    <div className="h-10 w-10 md:h-12 md:w-12 rounded-full border-2 border-foreground bg-muted flex items-center justify-center shrink-0">
                       <Zap className="h-5 w-5 md:h-6 md:w-6" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-4 md:pb-6 p-4 md:p-6 pt-0">
                  <div className="space-y-2 md:space-y-3">
                    <div className="flex justify-between text-xs md:text-sm font-bold">
                      <span>Progress</span>
                      <span>65%</span>
                    </div>
                    <Progress value={65} className="h-3 md:h-4 border-2 border-foreground bg-muted rounded-full [&>div]:bg-primary" />
                  </div>
                </CardContent>
                <CardFooter className="pt-0 p-4 md:p-6">
                  <Link href="/play/prisoners-dilemma" className="w-full">
                    <Button className="w-full h-10 md:h-12 text-base md:text-lg" variant="default">Resume Module</Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </section>

          {/* Tracks */}
          <section className="space-y-4 md:space-y-6">
             <h2 className="text-xl md:text-2xl font-bold uppercase tracking-tight">Learning Tracks</h2>
             <div className="grid gap-4 md:gap-6 sm:grid-cols-2">
                <TrackCard 
                  title="Fundamentals"
                  description="Nash equilibrium & strategic dominance."
                  progress={40}
                  color="bg-emerald-100"
                  icon={<GraduationCap className="h-6 w-6" />}
                />
                <TrackCard 
                  title="Biases"
                  description="Loss aversion & sunk costs."
                  progress={15}
                  color="bg-rose-100"
                  icon={<BrainIcon className="h-6 w-6" />}
                />
                <TrackCard 
                  title="Experiments"
                  description="The Ultimatum Game & Trust Game."
                  progress={0}
                  color="bg-indigo-100"
                  icon={<FlaskIcon className="h-6 w-6" />}
                />
             </div>
          </section>
        </div>

        {/* Sidebar - Right Column */}
        <div className="space-y-6 md:space-y-8">
          
          {/* Review Queue */}
          <Card className="bg-secondary/10 border-2 border-dashed border-foreground shadow-none">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                <RotateCcw className="h-4 w-4 md:h-5 md:w-5" />
                Spaced Repetition
              </CardTitle>
              <CardDescription className="text-sm">4 cards due for review</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 md:space-y-3 p-4 md:p-6 pt-0">
              <div className="flex items-center justify-between p-2 md:p-3 rounded-lg bg-card border-2 border-foreground hover:translate-x-1 transition-transform cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)]">
                 <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500 border border-foreground shrink-0" />
                    <span className="font-bold text-xs md:text-sm">Zero-Sum Game</span>
                 </div>
              </div>
              <div className="flex items-center justify-between p-2 md:p-3 rounded-lg bg-card border-2 border-foreground hover:translate-x-1 transition-transform cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)]">
                 <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-orange-500 border border-foreground shrink-0" />
                    <span className="font-bold text-xs md:text-sm">Pareto Efficiency</span>
                 </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 md:p-6 pt-0">
              <Link href="/review" className="w-full">
                 <Button variant="outline" className="w-full bg-card text-sm md:text-base">Start Review</Button>
              </Link>
            </CardFooter>
          </Card>

          {/* Ghost Replays */}
          <Card className="shadow-none border-2">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                <Clock className="h-4 w-4 md:h-5 md:w-5" />
                History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6 pt-0">
              <div className="space-y-1 relative pl-4 md:pl-6 border-l-2 border-muted">
                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-foreground" />
                <p className="font-bold text-xs md:text-sm">Tragedy of the Commons</p>
                <p className="text-[10px] md:text-xs font-mono text-muted-foreground">SCORE: 85/100</p>
              </div>
               <div className="space-y-1 relative pl-4 md:pl-6 border-l-2 border-muted">
                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-muted-foreground" />
                <p className="font-bold text-xs md:text-sm text-muted-foreground">Ultimatum Game</p>
                <p className="text-[10px] md:text-xs font-mono text-muted-foreground">FAILED</p>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}

// Helper Icons 
function BrainIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" /><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" /></svg>
  )
}

function FlaskIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.31" /><path d="M14 2v7.31" /><path d="M8.5 2h7" /><path d="M14 9.3a6.5 6.5 0 1 1-4 0" /></svg>
    )
}


function TrackCard({ title, description, progress, color, icon }: { title: string, description: string, progress: number, color: string, icon: React.ReactNode }) {
  return (
    <Card className="group hover:border-primary hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer shadow-none border-2">
      <CardHeader className="pb-2 md:pb-3 p-4 md:p-6">
        <div className="flex justify-between items-start">
          <div className={cn("p-2 md:p-3 rounded-lg border-2 border-foreground mb-2", color)}>
            {icon}
          </div>
          {progress > 0 && (
            <span className="font-mono text-[10px] md:text-xs font-bold bg-foreground text-background px-1.5 md:px-2 py-0.5 md:py-1 rounded">
              {progress}%
            </span>
          )}
        </div>
        <CardTitle className="text-lg md:text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-6 pt-0">
        <p className="text-xs md:text-sm font-medium text-muted-foreground leading-relaxed mb-3 md:mb-4">{description}</p>
        <Progress value={progress} className="h-1.5 md:h-2 bg-muted" />
      </CardContent>
    </Card>
  );
}
