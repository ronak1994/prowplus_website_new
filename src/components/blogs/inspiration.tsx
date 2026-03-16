import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function InspirationSection() {
  const quoteData = {
    category: "INSPIRATION",
    quote: "In many ways, I think AI is what we've been missing and waiting for when it comes to design systems.",
    attribution: "Dan Mall, founder of Design System University",
    slug: "ai-design-systems",
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Left Side - Image with Gradient Background */}
      <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden">
        {/* Blue Gradient Background with Grainy Texture */}
        <div 
          className="absolute inset-16 md:inset-20 rounded-lg"
          style={{
            background: "linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)",
          }}
        >
          {/* Grainy Texture Overlay */}
          <div 
            className="absolute inset-0 opacity-30 rounded-lg"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              mixBlendMode: "overlay",
            }}
          />
        </div>
        
        {/* White-bordered Portrait Container */}
        <div className="absolute inset-0 flex items-center justify-left p-8">
          <div className="relative w-full max-w-[350px] aspect-square rounded-lg border-4 border-white overflow-hidden shadow-lg">
            <Image
              src="/author.jpg"
              alt={quoteData.attribution}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Right Side - Quote Content */}
      <div className="flex flex-col justify-center space-y-6">
        {/* Category Badge */}
        <div>
          <span className="inline-block px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider rounded-md">
            {quoteData.category}
          </span>
        </div>

        {/* Large Quote */}
        <blockquote className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
          {quoteData.quote}
        </blockquote>

        {/* Attribution */}
        <p className="text-base md:text-lg text-foreground">
          {quoteData.attribution}
        </p>

        {/* Read Article Link */}
        <Link
          href={`/blog/${quoteData.slug}`}
          className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors underline underline-offset-4 font-medium"
        >
          Read article
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
