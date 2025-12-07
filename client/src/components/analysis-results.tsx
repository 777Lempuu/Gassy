import { 
  AlertCircle, 
  Info, 
  Leaf, 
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
import type { FoodAnalysisData } from "@/pages/home";

interface AnalysisResultsProps {
  data: FoodAnalysisData;
}

const FODMAP_ICONS: Record<string, any> = {
  fructose: Candy,
  fructans: Wheat,
  gos: Leaf,
  lactose: Milk,
  sorbitol: Droplets,
};

export function AnalysisResults({ data }: AnalysisResultsProps) {
  const getFodmapLevel = (value: number): "Low" | "Medium" | "High" => {
    if (value < 30) return "Low";
    if (value < 60) return "Medium";
    return "High";
  };

  const fodmapArray = [
    { name: "Fructose", key: "fructose", value: data.fodmapBreakdown.fructose },
    { name: "Fructans", key: "fructans", value: data.fodmapBreakdown.fructans },
    { name: "GOS", key: "gos", value: data.fodmapBreakdown.gos },
    { name: "Lactose", key: "lactose", value: data.fodmapBreakdown.lactose },
    { name: "Sorbitol", key: "sorbitol", value: data.fodmapBreakdown.sorbitol },
  ];

  const getRiskColor = (probability: number) => {
    if (probability < 30) return "text-primary";
    if (probability < 60) return "text-yellow-600";
    return "text-destructive";
  };

  const getRiskLabel = (probability: number) => {
    if (probability < 30) return "Low Risk";
    if (probability < 60) return "Moderate Risk";
    return "High Risk";
  };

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
                    data={[{ value: data.discomfortProbability }, { value: 100 - data.discomfortProbability }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill={data.discomfortProbability >= 60 ? "hsl(var(--destructive))" : data.discomfortProbability >= 30 ? "hsl(45 80% 60%)" : "hsl(var(--primary))"} />
                    <Cell fill="hsl(var(--muted))" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className={cn("text-4xl font-bold font-heading", getRiskColor(data.discomfortProbability))}>
                  {data.discomfortProbability}%
                </span>
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  {getRiskLabel(data.discomfortProbability)}
                </span>
              </div>
            </div>
            <div className="space-y-4 flex-1">
              <h3 className="text-lg font-medium">{data.summary}</h3>
              <div className="flex flex-wrap gap-2">
                {fodmapArray
                  .filter(item => getFodmapLevel(item.value) === "High")
                  .map(item => (
                    <Badge key={item.key} variant="destructive" className="rounded-full px-3 py-1">
                      High {item.name}
                    </Badge>
                  ))}
                {fodmapArray.filter(item => getFodmapLevel(item.value) === "High").length === 0 && (
                  <Badge variant="outline" className="rounded-full px-3 py-1 border-primary text-primary">
                    Low FODMAP Meal
                  </Badge>
                )}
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
            <div className="text-3xl">
              {data.ingredients[0]?.emoji || "🍽️"}
            </div>
            <div>
              <h4 className="font-bold text-lg">{data.dishName}</h4>
              <p className="text-sm text-muted-foreground">{data.ingredients.length} ingredients identified</p>
            </div>
            <div className="pt-4 border-t border-primary/10">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Confidence</span>
                <span className="font-medium">{data.confidence}%</span>
              </div>
              <Progress value={data.confidence} className="h-1 bg-primary/20" />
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
            {fodmapArray.map((item) => {
              const Icon = FODMAP_ICONS[item.key];
              const level = getFodmapLevel(item.value);
              
              return (
                <div key={item.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className={cn("h-4 w-4", 
                        level === "High" ? "text-destructive" : 
                        level === "Medium" ? "text-yellow-500" : "text-primary"
                      )} />
                      <span className="font-medium text-sm">{item.name}</span>
                    </div>
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full", 
                        level === "High" ? "bg-destructive/10 text-destructive" : 
                        level === "Medium" ? "bg-yellow-500/10 text-yellow-600" : "bg-primary/10 text-primary"
                    )}>
                      {level}
                    </span>
                  </div>
                  <Progress 
                    value={item.value} 
                    className="h-2" 
                    indicatorClassName={cn(
                       level === "High" ? "bg-destructive" : 
                       level === "Medium" ? "bg-yellow-500" : "bg-primary"
                    )}
                  />
                </div>
              );
            })}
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
              {data.ingredients.map((ingredient, index) => (
                <AccordionItem key={ingredient.name} value={`item-${index}`} className="border-b-muted/50 px-4">
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-3 w-full">
                      <span className="text-xl">{ingredient.emoji}</span>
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
                      {ingredient.reason}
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
