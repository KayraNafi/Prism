import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Zap, BarChart3, Play, ArrowRight, Layers, Users } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section - Bento Style */}
      <section className="container px-4 py-8 md:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          
          {/* Main Headline Block */}
          <div className="lg:col-span-8 flex flex-col justify-center space-y-4 md:space-y-6">
            <div className="inline-flex items-center rounded-lg border-2 border-foreground bg-primary/10 px-3 py-1 text-xs md:text-sm font-bold text-primary w-fit shadow-[2px_2px_0px_0px_var(--color-foreground)]">
              <span className="mr-2">●</span>
              v2.0 Early Access
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.9]">
              LEARN <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                BY PLAYING.
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-muted-foreground max-w-2xl">
              Master Game Theory and Cognitive Biases through interactive simulations. No textbooks. Just you, the math, and the consequences.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2 md:pt-4">
              <Link href="/dashboard" className="w-full sm:w-auto">
                <Button size="lg" variant="retro" className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 text-base md:text-lg border-2">
                  Start Playing Now
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 text-base md:text-lg bg-card">
                Explore Modules
              </Button>
            </div>
          </div>

          {/* Hero Visual / Feature Grid */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 md:gap-6 mt-6 lg:mt-0">
             <Card className="bg-accent border-2 border-foreground shadow-retro hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                <CardContent className="p-4 md:p-6 lg:p-8 flex flex-col items-center justify-center text-center h-full space-y-2 md:space-y-4">
                   <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-white rounded-full border-2 border-foreground flex items-center justify-center shadow-retro">
                      <Zap className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-foreground" />
                   </div>
                   <div>
                      <h3 className="font-black text-lg md:text-xl lg:text-2xl">Instant Payoffs</h3>
                      <p className="font-medium opacity-80 text-xs md:text-sm lg:text-base">Real-time feedback matrices.</p>
                   </div>
                </CardContent>
             </Card>

             <Card className="bg-primary text-primary-foreground border-2 border-foreground shadow-retro hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                <CardContent className="p-4 md:p-6 lg:p-8 flex flex-col items-center justify-center text-center h-full space-y-2 md:space-y-4">
                   <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-white rounded-full border-2 border-foreground flex items-center justify-center shadow-retro">
                      <Users className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-foreground" />
                   </div>
                   <div>
                      <h3 className="font-black text-lg md:text-xl lg:text-2xl">Ghost Replays</h3>
                      <p className="font-medium opacity-80 text-xs md:text-sm lg:text-base">Play against your past self.</p>
                   </div>
                </CardContent>
             </Card>
          </div>
        </div>
      </section>

      {/* Featured Tracks - Horizontal Scroll / Grid */}
      <section className="border-y-2 border-foreground bg-card">
        <div className="container px-4 py-8 md:py-12 lg:py-16 space-y-6 md:space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">POPULAR TRACKS</h2>
              <p className="text-muted-foreground font-medium mt-1 md:mt-2 text-sm md:text-base">Curated paths to build your intuition.</p>
            </div>
            <Button variant="link" className="text-base md:text-lg font-bold hidden sm:flex">View All Tracks <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5"/></Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <TrackCard 
              icon={<Layers className="w-8 h-8" />}
              title="Game Theory 101"
              description="The Prisoners Dilemma, Stag Hunt, and Chicken. The building blocks of strategy."
              color="bg-emerald-100"
              accent="text-emerald-700"
            />
            <TrackCard 
              icon={<Brain className="w-8 h-8" />}
              title="Cognitive Biases"
              description="Why we make bad decisions. Loss Aversion, Sunk Cost, and Anchoring."
              color="bg-rose-100"
              accent="text-rose-700"
            />
             <TrackCard 
              icon={<BarChart3 className="w-8 h-8" />}
              title="Classic Experiments"
              description="Famous psychological studies replicated as interactive games."
              color="bg-indigo-100"
              accent="text-indigo-700"
            />
          </div>
        </div>
      </section>

      {/* CTA / Footer Area */}
      <section className="bg-foreground text-background py-12 md:py-16 lg:py-24">
         <div className="container px-4 text-center space-y-6 md:space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter">
              READY TO PLAY?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-background/70 max-w-2xl mx-auto px-4">
              Join thousands of learners building better mental models. 
              Free for everyone. No account required to start.
            </p>
            <Button size="lg" variant="retro" className="h-12 md:h-14 lg:h-16 px-6 md:px-8 lg:px-10 text-base md:text-lg lg:text-xl bg-accent text-foreground hover:bg-background border-2 border-background">
               Launch Prism v2.0
            </Button>
         </div>
      </section>
    </div>
  );
}

function TrackCard({ icon, title, description, color, accent }: { icon: React.ReactNode, title: string, description: string, color: string, accent: string }) {
  return (
    <div className="group relative">
      <div className="absolute inset-0 bg-foreground translate-x-1 translate-y-1 md:translate-x-2 md:translate-y-2 rounded-xl" />
      <Card className={`relative h-full border-2 border-foreground transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 md:group-hover:-translate-x-1 md:group-hover:-translate-y-1 bg-card`}>
        <CardHeader className="p-4 md:p-6">
          <div className={`w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 border-foreground flex items-center justify-center mb-3 md:mb-4 shadow-sm ${color} ${accent}`}>
            {icon}
          </div>
          <CardTitle className="text-xl md:text-2xl">{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-4 md:p-6 pt-0">
          <p className="text-muted-foreground font-medium leading-relaxed mb-4 md:mb-6 text-sm md:text-base">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-2 font-bold text-xs md:text-sm uppercase tracking-wide">
            <span className="bg-foreground text-background px-2 py-1 rounded">3 Modules</span>
            <span className="bg-muted text-muted-foreground px-2 py-1 rounded border border-muted-foreground/20">15 Mins</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
