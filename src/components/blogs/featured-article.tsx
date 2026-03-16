import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import {
  Card,
  CardContent,
 
} from "@/components/ui/card"

import { ArrowRight, ArrowUpRight } from "lucide-react"

export function FeaturedArticle() {
  return (
    <Card className="relative w-full overflow-hidden shadow-none p-4 mt-10">
     
     
      <CardContent>
        <div className="flex items-center justify-between gap-4">
          
          {/* Right side - Heading and paragraph */}
          <div className="flex items-center gap-2 text-left">
            <h2 className="text-xl font-bold">AI-Native Workspace</h2>
            <p className="text-sm text-muted-foreground">See How We Are Helping Businesses Succeed With AI-Native Workspace</p>
          </div>
          {/* Left side - Read More */}
          <div className="flex items-center gap-2">
            <AnimatedGradientText >Read More</AnimatedGradientText>
            <ArrowUpRight className="w-4 h-4" />
          </div>
          
       
        </div>
      </CardContent>
    </Card>
  );
}
