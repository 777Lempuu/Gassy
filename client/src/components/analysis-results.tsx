import { motion } from "framer-motion";
import { 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight, 
  Info, 
  Leaf, 
  AlertTriangle,
  Droplets,
  Zap,
  Wheat,
  Milk,
  Candy
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { cn } from "@/lib/utils";

interface FodmapData {
  name: string;
  value: number;
  level: "Low" | "Medium" | "High";
  color: string;
  icon: any;
}

const FODMAP_BREAKDOWN: FodmapData[] = [
  { name: "Fructose", value: 15, level: "Low", color: "hsl(155 45% 45%)", icon: Candy },
  { name: "Fructans", value: 85, level: "High", color: "hsl(0 84% 60%)", icon: Wheat },
  { name: "GOS", value: 5, level: "Low", color: "hsl(155 45% 45%)", icon: Leaf },
  { name: "Lactose", value: 45, level: "Medium", color: "hsl(45 80% 60%)", icon: Milk },
  { name: "Sorbitol", value: 65, level: "High", color: "hsl(0 84% 60%)", icon: Droplets },
];

const IDENTIFIED_INGREDIENTS = [
  { name: "Garlic", risk: "High", reason: "Rich in Fructans", icon: "🧄" },
  { name: "Mushrooms", risk: "High", reason: "Contains Mannitol", icon: "🍄" },
  { name: "Wheat Pasta", risk: "Medium", reason: "Contains Fructans", icon: "🍝" },
  { name: "Cream Sauce", risk: "Medium", reason: "Contains Lactose", icon: "🥛" },
  { name: "Parsley", risk: "Low", reason: "Safe to eat", icon: "🌿" },
];

export function AnalysisResults() {
  const discomfortChance = 88;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Top Section: Score & Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Risk Card */}
        <Card className="md:col-span-2 overflow-hidden border-none shadow-lg bg-gradient-to-br from-card to-accent/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-accent-foreground" />
              Discomfort Probability
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative h-40 w-40 flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[{ value: discomfortChance }, { value: 100 - discomfortChance }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill="hsl(var(--destructive))" />
                    <Cell fill="hsl(var(--muted))" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold font-heading text-destructive">{discomfortChance}%</span>
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">High Risk</span>
              </div>
            </div>
            <div className="space-y-4 flex-1">
              <h3 className="text-lg font-medium">This meal is likely to cause discomfort.</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Based on our analysis, this <strong>Garlic Mushroom Pasta</strong> contains several high-FODMAP ingredients. 
                Sensitive individuals may experience bloating or gas.
              </p>
              <div className="flex gap-2">
                <Badge variant="destructive" className="rounded-full px-3 py-1">High Fructans</Badge>
                <Badge variant="destructive" className="rounded-full px-3 py-1">High Polyols</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Summary */}
        <Card className="border-none shadow-md bg-primary/5">
          <CardHeader>
            <CardTitle className="text-primary">Detected Dish</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl">🍝</div>
            <div>
              <h4 className="font-bold text-lg">Garlic Mushroom Pasta</h4>
              <p className="text-sm text-muted-foreground">Creamy sauce base</p>
            </div>
            <div className="pt-4 border-t border-primary/10">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Confidence</span>
                <span className="font-medium">98%</span>
              </div>
              <Progress value={98} className="h-1 bg-primary/20" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: FODMAP Levels */}
        <div className="space-y-6">
          <h3 className="text-xl font-heading font-semibold flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-primary" />
            FODMAP Breakdown
          </h3>
          <div className="space-y-4">
            {FODMAP_BREAKDOWN.map((item) => (
              <div key={item.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <item.icon className={cn("h-4 w-4", 
                      item.level === "High" ? "text-destructive" : 
                      item.level === "Medium" ? "text-yellow-500" : "text-primary"
                    )} />
                    <span className="font-medium text-sm">{item.name}</span>
                  </div>
                  <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full", 
                      item.level === "High" ? "bg-destructive/10 text-destructive" : 
                      item.level === "Medium" ? "bg-yellow-500/10 text-yellow-600" : "bg-primary/10 text-primary"
                  )}>
                    {item.level}
                  </span>
                </div>
                <Progress 
                  value={item.value} 
                  className="h-2" 
                  indicatorClassName={cn(
                     item.level === "High" ? "bg-destructive" : 
                     item.level === "Medium" ? "bg-yellow-500" : "bg-primary"
                  )}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Ingredients Analysis */}
        <div className="space-y-6">
          <h3 className="text-xl font-heading font-semibold flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            Ingredient Analysis
          </h3>
          <Card className="border-muted bg-card/50">
            <Accordion type="single" collapsible className="w-full">
              {IDENTIFIED_INGREDIENTS.map((ingredient, index) => (
                <AccordionItem key={ingredient.name} value={`item-${index}`} className="border-b-muted/50 px-4">
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-3 w-full">
                      <span className="text-xl">{ingredient.icon}</span>
                      <span className="font-medium">{ingredient.name}</span>
                      <div className="ml-auto mr-4">
                         {ingredient.risk === "High" && <Badge variant="outline" className="border-destructive text-destructive">High Risk</Badge>}
                         {ingredient.risk === "Medium" && <Badge variant="outline" className="border-yellow-500 text-yellow-600">Caution</Badge>}
                         {ingredient.risk === "Low" && <Badge variant="outline" className="border-primary text-primary">Safe</Badge>}
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 pl-10">
                    <div className="flex items-start gap-2 text-sm">
                      <Info className="h-4 w-4 mt-0.5 shrink-0 opacity-50" />
                      {ingredient.reason}.
                      {ingredient.risk === "High" && " Consider smaller portions or enzyme supplements."}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>
      </div>
    </div>
  );
}
