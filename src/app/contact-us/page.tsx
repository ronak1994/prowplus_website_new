"use client";
import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import PageContent from "@/components/page-content";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShineBorder } from "@/components/ui/shine-border"
import { RainbowButton } from "@/components/magicui/rainbow-button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import Image from "next/image"
import { Quote } from "lucide-react"
import { useEffect, useState } from "react";
import { GridPattern } from "@/components/magicui/grid-pattern";
import { cn } from "@/lib/utils";


export default function ContactUsPage() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const testimonials = [
    {
      quote: "ProwPlus has transformed how we work. The AI-powered workspace has increased our productivity by 40% and streamlined our entire workflow.",
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      image: "/author.jpg",
    },
    {
      quote: "The best investment we've made this year. ProwPlus's intelligent automation has saved us countless hours and improved our team collaboration significantly.",
      name: "Michael Chen",
      role: "CTO, InnovateLabs",
      image: "/author.jpg",
    },
    {
      quote: "Outstanding platform with exceptional support. Our team loves the intuitive interface and powerful AI features that make complex tasks simple.",
      name: "Emily Rodriguez",
      role: "Director, Digital Solutions",
      image: "/author.jpg",
    },
  ];

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  // Auto-scroll functionality
  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000); // Auto-scroll every 5 seconds

    return () => clearInterval(interval);
  }, [api]);

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background GridPattern */}
      <div className="fixed inset-0 -z-10">
        <GridPattern
          width={100}
          height={100}
          x={-10}
          y={-10}
          strokeDasharray="0"
          className={cn(
            "fill-gray-400/5 stroke-gray-400/5",
            "[mask-image:radial-gradient(800px_circle_at_center,white,transparent)]",
          )}
        />
      </div>
      
      <Header />
      <PageContent>
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
            {/* Left Side - Text and Logos */}
            <div className="space-y-8">
              <div>
                <h1 className="text-6xl md:text-6xl font-bold text-foreground mb-4">
                  Schedule a <br />demo
                </h1>
                <p className="text-lg text-muted-foreground">
                  Build better websites — faster — with the power of ProwPlus. Backed by advanced security, custom traffic scaling, guaranteed uptime, and much more.
                </p>
              </div>
              
              {/* Testimonial Slider */}
              <div className="mt-8">
                <Carousel
                  setApi={setApi}
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {testimonials.map((testimonial, index) => (
                      <CarouselItem key={index}>
                        <div className="p-6 rounded-lg">
                          <Quote className="w-8 h-8 text-primary mb-4 opacity-50" />
                          <p className="text-foreground mb-6 text-lg leading-relaxed">
                            {testimonial.quote}
                          </p>
                          <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted">
                              <Image
                                src={testimonial.image}
                                alt={testimonial.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            </div>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {/* Pagination Dots */}
                  <div className="flex justify-center gap-2 mt-4">
                    {Array.from({ length: count }).map((_, index) => (
                      <button
                        key={index}
                        onClick={() => api?.scrollTo(index)}
                        className={`h-2 rounded-full transition-all ${
                          index + 1 === current
                            ? "w-8 bg-primary"
                            : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </Carousel>
              </div>
        
            </div>

            {/* Right Side - Contact Form */}
            <div className="flex justify-center lg:justify-end">
              <Card className="relative w-full max-w-[450px] overflow-hidden">
      <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
      <CardHeader>
        <CardTitle>Contact Us</CardTitle>
        <CardDescription>
          Get in touch with our team
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" type="text" placeholder="John" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" type="text" placeholder="Doe" required />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="businessEmail">Business Email</Label>
              <Input id="businessEmail" type="email" placeholder="john.doe@company.com" required />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" type="text" placeholder="Company Name" required />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" type="text" placeholder="Your Job Title" required />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="companySize">Company Size</Label>
              <select
                id="companySize"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
                required
              >
                <option value="">Select company size</option>
                <option value="1-10">1-10 employees</option>
                <option value="11-50">11-50 employees</option>
                <option value="51-200">51-200 employees</option>
                <option value="201-500">201-500 employees</option>
                <option value="501-1000">501-1000 employees</option>
                <option value="1000+">1000+ employees</option>
              </select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="country">Country</Label>
              <select
                id="country"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
                required
              >
                <option value="">Select country</option>
                <option value="US">United States</option>
                <option value="CA">Canada</option>
                <option value="UK">United Kingdom</option>
                <option value="AU">Australia</option>
                <option value="IN">India</option>
                <option value="DE">Germany</option>
                <option value="FR">France</option>
                <option value="JP">Japan</option>
                <option value="CN">China</option>
                <option value="BR">Brazil</option>
                <option value="MX">Mexico</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
            </div>
            
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="agree"
                className="mt-1 h-4 w-4 rounded border-input text-primary focus:ring-ring focus:ring-offset-0"
                required
              />
              <Label htmlFor="agree" className="text-sm font-normal cursor-pointer">
                I agree to the terms and conditions and privacy policy
              </Label>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <RainbowButton variant="outline" className="w-full" type="submit">Submit</RainbowButton>
      </CardFooter>
    </Card>
            </div>
          </div>
        </div>

      
      </PageContent>
      <Footer />
    </main>
  );
}
