import { Globe } from "../ui/globe";
import { NeonGradientCard } from "../ui/neon-gradient-card";
import { Input } from "../ui/input";
import { RainbowButton } from "../magicui/rainbow-button";

export default function SubscribeSection() {
  return (
    <div className="w-full mt-15">
    <NeonGradientCard 
      borderSize={1} 
      className=" w-full relative overflow-hidden custom-gradient-card-footer"
   
      >
      <div className="relative z-10" >
      <br />
        <div className="space-y-6 max-w-2xl">
          <h2 className="text-2xl md:text-5xl font-bold text-foreground text-white">
            Unlock exclusive content
          </h2>
          <p className="text-muted-foreground text-lg text-white">
            Stay updated with the latest news, features, and updates from ProwPlus AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              type="text"
              placeholder="Name"
              className="flex-1 text-white placeholder:text-white"
            />
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 text-white placeholder:text-white"
            />
            <RainbowButton variant="outline">Subscribe</RainbowButton>
          </div>
        </div>
        <br />
      </div>

   
    </NeonGradientCard>
  </div>  
  );
}