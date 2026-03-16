"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type EbookItem = {
  id: string;
  type: "WEBINAR" | "EBOOK";
  title: string;
  link: string;
  borderColor: "blue" | "purple";
  background: "light" | "dark";
  image?: string;
};

const ebookData: EbookItem[] = [
  {
    id: "1",
    type: "WEBINAR",
    title: "Webflow + SoDA Live: New strategies for modern agencies",
    link: "/webinars/webflow-soda",
    borderColor: "blue",
    background: "light",
    image: "/author.jpg",
  },
  {
    id: "2",
    type: "WEBINAR",
    title: "SEO to AEO: Navigating the future of search",
    link: "/webinars/seo-to-aeo",
    borderColor: "purple",
    background: "light",
  },
  {
    id: "3",
    type: "WEBINAR",
    title: "How to fuel AEO authority with earned media insights",
    link: "/webinars/aeo-earned-media",
    borderColor: "blue",
    background: "light",
    image: "/dashboard.png",
  },
  {
    id: "4",
    type: "EBOOK",
    title: "Building a best-in-class generating website",
    link: "/ebooks/best-in-class-website",
    borderColor: "blue",
    background: "dark",
    image: "/introducing.png",
  },
  {
    id: "5",
    type: "WEBINAR",
    title: "Advanced conversion strategies for modern web",
    link: "/webinars/conversion-strategies",
    borderColor: "purple",
    background: "light",
  },
  {
    id: "6",
    type: "EBOOK",
    title: "The complete guide to AI-powered design systems",
    link: "/ebooks/ai-design-systems",
    borderColor: "blue",
    background: "dark",
  },
];

export default function EbookSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  useEffect(() => {
    if (!api) return;

    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());

    api.on("select", () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    });
  }, [api]);

  const getBorderGradient = (color: "blue" | "purple") => {
    if (color === "blue") {
      return "from-blue-400 via-blue-500 to-blue-600";
    }
    return "from-purple-400 via-purple-500 to-purple-600";
  };

  return (
    <div className="mt-16">
      {/* Header with Title and Navigation */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Ebooks and webinars
        </h2>
        
        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full bg-black hover:bg-black/80 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => api?.scrollPrev()}
            disabled={!canScrollPrev}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full bg-black hover:bg-black/80 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => api?.scrollNext()}
            disabled={!canScrollNext}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Carousel - Full Width on Scroll */}
      <div className="w-[100vw] relative left-1/2 -translate-x-1/2 pl-4 sm:pl-6 lg:pl-8 pr-4 sm:pr-6 lg:pr-8">
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
        <CarouselContent className="-ml-4 sm:-ml-6 lg:-ml-8">
          {ebookData.map((item) => (
            <CarouselItem
              key={item.id}
              className="pl-4 sm:pl-6 lg:pl-8 basis-[85%] sm:basis-[65%] lg:basis-[48%] xl:basis-[38%]"
            >
              <Link href={item.link} className="block group h-full">
                <div
                  className={`relative h-full rounded-lg overflow-hidden p-0.5 ${
                    item.background === "dark"
                      ? "bg-gradient-to-br " + getBorderGradient(item.borderColor)
                      : "bg-white"
                  }`}
                  style={{
                    backgroundImage: item.background === "light" 
                      ? `linear-gradient(to bottom right, ${
                          item.borderColor === "blue"
                            ? "rgba(96, 165, 250, 0.3), rgba(59, 130, 246, 0.5)"
                            : "rgba(196, 181, 253, 0.3), rgba(167, 139, 250, 0.5)"
                        }), url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.3'/%3E%3C/svg%3E")`
                      : undefined,
                    backgroundSize: item.background === "light" ? "100% 100%, 20px 20px" : undefined,
                  }}
                >
                  <div
                    className={`relative h-full rounded-lg p-6 flex flex-col ${
                      item.background === "dark"
                        ? "bg-black text-white"
                        : "bg-white text-foreground"
                    }`}
                  >
                    {/* Badge */}
                    <div className="mb-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider ${
                          item.background === "dark"
                            ? "bg-blue-600 text-white"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                        }`}
                      >
                        {item.type === "WEBINAR" ? "WEBINARS" : "EBOOKS"}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-lg font-semibold mb-6 flex-1 ${
                        item.background === "dark"
                          ? "text-white"
                          : "text-foreground"
                      }`}
                    >
                      {item.title}
                    </h3>

                    {/* CTA Link */}
                    <div className="mt-auto">
                      <span
                        className={`inline-flex items-center gap-2 underline underline-offset-4 font-medium group-hover:gap-3 transition-all ${
                          item.background === "dark"
                            ? "text-white"
                            : "text-foreground"
                        }`}
                      >
                        {item.type === "WEBINAR" ? "Watch webinar" : "Read ebook"}
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Background Image if provided */}
                    {item.image && (
                      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20 blur-sm pointer-events-none overflow-hidden rounded-b-lg">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      </div>
    </div>
  );
}
