import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadZone } from "@/components/upload-zone";
import { AnalysisResults } from "@/components/analysis-results";
import { Loader2, ScanLine, ArrowLeft, Info, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import generatedImage from '@assets/generated_images/friendly_3d_healthy_food_illustration.png';
import { cn } from "@/lib/utils";

export default function Home() {
  const [viewState, setViewState] = useState<"idle" | "analyzing" | "results">("idle");
  const [image, setImage] = useState<string | null>(null);
  const { toast } = useToast();

  const handleImageSelected = (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setImage(imageUrl);
    setViewState("analyzing");

    // Simulate analysis delay
    setTimeout(() => {
      setViewState("results");
      toast({
        title: "Analysis Complete",
        description: "We've successfully identified the ingredients and FODMAP content.",
      });
    }, 3000);
  };

  const reset = () => {
    setViewState("idle");
    setImage(null);
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 h-16">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">Gassy</span>
          </div>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Info className="h-4 w-4 mr-2" />
            About FODMAPs
          </Button>
        </div>
      </nav>

      <main className="container mx-auto px-4 pt-24 pb-12">
        <AnimatePresence mode="wait">
          {viewState === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div className="text-center space-y-6">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors rounded-full px-4 py-1.5 text-sm font-medium mb-4">
                  ✨ AI-Powered Gut Health
                </Badge>
                <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-foreground leading-[1.1]">
                  Eat with <span className="text-primary">Confidence</span>, <br/>
                  Not Discomfort.
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Upload a photo of your meal. Gassy instantly analyzes ingredients and estimates FODMAP levels to help you manage your digestion.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                  <UploadZone onImageSelected={handleImageSelected} />
                  <div className="mt-6 flex items-center justify-center gap-8 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>Instant Analysis</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>Privacy Focused</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>Scientific Data</span>
                    </div>
                  </div>
                </div>
                
                <div className="order-1 md:order-2 relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-75 transition duration-1000" />
                  <img 
                    src={generatedImage} 
                    alt="Healthy Food" 
                    className="relative rounded-[2rem] shadow-2xl w-full object-cover aspect-[4/3] transform transition duration-500 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {viewState === "analyzing" && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center min-h-[60vh] space-y-8"
            >
              <div className="relative h-64 w-64 rounded-3xl overflow-hidden shadow-2xl">
                 {image && <img src={image} alt="Analyzing" className="h-full w-full object-cover" />}
                 <div className="absolute inset-0 bg-black/20 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="h-full w-full absolute animate-scan-y bg-gradient-to-b from-transparent via-primary/50 to-transparent opacity-50" />
                 </div>
              </div>
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-heading font-semibold flex items-center gap-3">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  Analyzing Ingredients...
                </h2>
                <p className="text-muted-foreground">Identifying potential triggers and calculating FODMAP score.</p>
              </div>
            </motion.div>
          )}

          {viewState === "results" && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-5xl mx-auto space-y-6"
            >
              <Button 
                variant="ghost" 
                onClick={reset} 
                className="hover:bg-muted/50 -ml-4 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Scan Another Meal
              </Button>
              
              <div className="flex flex-col md:flex-row gap-8 mb-8">
                 <div className="w-full md:w-1/3">
                    <div className="rounded-2xl overflow-hidden shadow-lg sticky top-24">
                       {image && <img src={image} alt="Analyzed Food" className="w-full aspect-square object-cover" />}
                    </div>
                 </div>
                 <div className="w-full md:w-2/3">
                    <AnalysisResults />
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border/50 py-8 mt-12 bg-muted/20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 Gassy. Not medical advice. Consult a dietitian for personalized guidance.</p>
        </div>
      </footer>

      {/* Custom Keyframe for scan animation */}
      <style>{`
        @keyframes scan-y {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-scan-y {
          animation: scan-y 2s linear infinite;
        }
      `}</style>
    </div>
  );
}

function Badge({ children, className, variant = "default" }: { children: React.ReactNode, className?: string, variant?: "default" | "outline" | "destructive" }) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      variant === "default" && "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
      variant === "destructive" && "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
      variant === "outline" && "text-foreground",
      className
    )}>
      {children}
    </span>
  );
}
