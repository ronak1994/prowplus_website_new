"use client";

import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import PageContent from "@/components/page-content";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ChevronRight, Headset } from "lucide-react";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { ShineBorder } from "@/components/ui/shine-border";
import { RainbowButton } from "@/components/magicui/rainbow-button";

const PRICING_TABS = [
  { id: "services", label: "Services" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "sales", label: "Sales" },
];

const TAB_DESCRIPTIONS: Record<string, string> = {
  services:
    "Experience the power of an AI-native workspace — deliver projects faster, remove manual busywork, and make your team 10x more effective with proprietary ProwPlus workflows.",
  manufacturing:
    "Digitize your shop floor with AI-powered product lifecycle, planning, warehouse, and replenishment flows so you can scale production without losing control.",
  sales:
    "Give your revenue teams an AI co-pilot across sales, CRM, and marketing — from prospecting to renewals — so every interaction is faster, smarter, and more contextual.",
};

const PRICING_BY_TAB: Record<
  string,
  Array<{
    name: string;
    tagline: string;
    price: string;
    priceSuffix: string;
    featuresTitle: string;
    featureGroups: Array<{ group: string; items: string[] }>;
  }>
> = {
  services: [
    {
      name: "Foundation",
      tagline:
        "Projects & team essentials to get started with AI-powered workflows.",
      price: "$9",
      priceSuffix: "/month / user",
      featuresTitle: "Everything you need to start",
      featureGroups: [
        {
          group: "MODULES",
          items: [
            "Projects & task management",
            "Team collaboration hub",
            "Time tracking & checklists",
            "AI suggestions on everyday work",
          ],
        },
      ],
    },
    {
      name: "ADVANCED",
      tagline:
        "Unleash the full power of our AI suite across communication, projects and HR for unmatched execution speed.",
      price: "$12",
      priceSuffix: "/month / user",
      featuresTitle: "All Foundation features +",
      featureGroups: [
        {
          group: "MODULES",
          items: [
            "Multi-channel communication",
            "Advanced project automation",
            "HR workflows & approvals",
            "Tailored workflows for your teams",
          ],
        },
      ],
    },
    {
      name: "CUSTOM",
      tagline:
        "Tailor-made AI workspace with custom modules, onboarding and success plan.",
      price: "Custom",
      priceSuffix: "",
      featuresTitle: "Includes",
      featureGroups: [
        { group: "MODULES", items: ["Custom module selection", "Dedicated support", "Enterprise integrations"] },
      ],
    },
  ],
  manufacturing: [
    {
      name: "Foundation",
      tagline:
        "Product lifecycle essentials to connect design, planning and production with AI assistance.",
      price: "$9",
      priceSuffix: "/month / user",
      featuresTitle: "Everything you need to start",
      featureGroups: [
        {
          group: "MODULES",
          items: [
            "Product lifecycle tracking",
            "Design-to-production handoffs",
            "Version control & change logs",
            "Basic production dashboards",
          ],
        },
      ],
    },
    {
      name: "ADVANCED",
      tagline:
        "Unleash full power of AI across lifecycle, warehouse and replenishment for always-on, optimized operations.",
      price: "$12",
      priceSuffix: "/month / user",
      featuresTitle: "All Foundation features +",
      featureGroups: [
        {
          group: "MODULES",
          items: [
            "Advanced product lifecycle control",
            "Warehouse & inventory management",
            "Smart replenishment & alerts",
            "AI-driven demand & capacity insights",
          ],
        },
      ],
    },
    {
      name: "CUSTOM",
      tagline:
        "Tailor-made manufacturing flows, plant-level rollouts and integrations for complex setups.",
      price: "Custom",
      priceSuffix: "",
      featuresTitle: "Includes",
      featureGroups: [
        { group: "MODULES", items: ["Custom module selection", "Dedicated support", "Enterprise integrations"] },
      ],
    },
  ],
  sales: [
    {
      name: "Foundation",
      tagline:
        "Sales & CRM essentials to give every rep an organized, AI-assisted pipeline.",
      price: "$9",
      priceSuffix: "/month / user",
      featuresTitle: "Everything you need to start",
      featureGroups: [
        {
          group: "MODULES",
          items: [
            "Sales pipeline & stages",
            "Core CRM & account views",
            "Lead capture & assignment",
            "Deal tracking & reminders",
          ],
        },
      ],
    },
    {
      name: "ADVANCED",
      tagline:
        "Unleash full-funnel AI — communication, sales & CRM and marketing working together in one suite.",
      price: "$12",
      priceSuffix: "/month / user",
      featuresTitle: "All Foundation features +",
      featureGroups: [
        {
          group: "MODULES",
          items: [
            "Multi-channel communication (email, WhatsApp, more)",
            "Sales & CRM automation",
            "Marketing campaigns & journeys",
            "AI copy, scoring & next-best-action",
          ],
        },
      ],
    },
    {
      name: "CUSTOM",
      tagline:
        "Tailor-made GTM stack with custom objects, territories and enterprise governance.",
      price: "Custom",
      priceSuffix: "",
      featuresTitle: "Includes",
      featureGroups: [
        { group: "MODULES", items: ["Custom module selection", "Dedicated support", "Enterprise integrations"] },
      ],
    },
  ],
};

const SIDEBAR_CARDS = [
  {
    title: "Rewards and Recognition",
    description:
      "Recognize and reward your employees for their achievements. Build a culture of appreciation and boost engagement with our integrated rewards platform.",
    cta: "Sign up",
  },
  {
    title: "ProwPlus Learn",
    description:
      "Build a learning culture with courses, certifications, and skill tracking. Upskill your team and stay ahead of the curve.",
    cta: "Sign up",
  },
];

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState("services");
  const [isYearly, setIsYearly] = useState(true);
  const activeTabLabel = PRICING_TABS.find((t) => t.id === activeTab)?.label ?? "Services";

  return (
    <main>
      <Header />
      <PageContent>
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-7xl">
          {/* Header section */}
          <div className="mb-10">
            <p className="text-sm text-muted-foreground mb-1">Our pricing</p>
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
              Get Started With AI Native<br /> Workspace Experience
            </h1>
          </div>

          {/* Tabs + Monthly/Yearly toggle row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10 border-b border-border pb-2">
            <div className="flex gap-8">
              {PRICING_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "text-base font-medium transition-colors sm:text-lg pb-2 -mb-px border-b-4",
                    activeTab === tab.id
                      ? "border-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {activeTab === tab.id ? (
                    <AnimatedGradientText
                      className="text-base sm:text-lg font-medium"
                      colorFrom="#3b82f6"
                      colorTo="#10b981"
                    >
                      {tab.label}
                    </AnimatedGradientText>
                  ) : (
                    tab.label
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "text-sm font-medium",
                  !isYearly ? "text-foreground" : "text-muted-foreground"
                )}
              >
                Monthly
              </span>
              <Label htmlFor="pricing-toggle" className="cursor-pointer">
                <Switch
                  id="pricing-toggle"
                  checked={isYearly}
                  onCheckedChange={setIsYearly}
                />
              </Label>
              <span
                className={cn(
                  "text-sm font-medium",
                  isYearly ? "text-foreground" : "text-muted-foreground"
                )}
              >
                Yearly (Save up to 33%)
              </span>
            </div>
          </div>

          {/* Section subheading + description */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-foreground border-b-2 border-primary pb-1 w-fit mb-3">
              {activeTabLabel}
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              {TAB_DESCRIPTIONS[activeTab]}
            </p>
          </div>

          {/* Main content: two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
            {/* Left column: pricing cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {PRICING_BY_TAB[activeTab]?.map((plan) => (
                <Card
                  key={plan.name}
                  className={cn(
                    "flex flex-col relative overflow-hidden bg-card transition-transform",
                    plan.name === "ADVANCED"
                      ? "border-0 scale-[1.02] md:scale-[1.05] shadow-md"
                      : "border-border"
                  )}
                >
                  {plan.name === "ADVANCED" && (
                    <div className="absolute top-3 right-3 z-20">
                      <span className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide shadow-sm">
                        Recommended
                      </span>
                    </div>
                  )}
                  {plan.name === "ADVANCED" && (
                    <ShineBorder
                      shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
                      borderWidth={1}
                    />
                  )}
                  <CardHeader
                    className={cn(
                      "pb-4",
                      plan.name === "ADVANCED" && "relative z-10"
                    )}
                  >
                    <CardTitle className="text-base font-bold uppercase tracking-wide">
                      {plan.name}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {plan.tagline}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className={cn("flex-1 space-y-6", plan.name === "ADVANCED" && "relative z-10")}>
                    <div>
                      <p className="text-2xl font-semibold text-foreground">
                        {plan.price}
                      </p>
                      <span className="text-sm text-muted-foreground">
                        {plan.priceSuffix}
                      </span>
                    </div>
                    <RainbowButton variant="outline" className="w-full" size="lg">
                      Free Trial
                    </RainbowButton>
                    <div className="space-y-4 pt-2">
                      <h4 className="text-sm font-semibold text-foreground">
                        {plan.featuresTitle}
                      </h4>
                      <ul className="space-y-3">
                        {plan.featureGroups.map((group) => (
                          <li key={group.group}>
                            <p className="text-xs font-semibold uppercase text-muted-foreground mb-1.5">
                              {group.group}
                            </p>
                            <ul className="space-y-1">
                              {group.items.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-sm text-foreground"
                                >
                                  <ChevronRight
                                    className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5"
                                    strokeWidth={2.5}
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Right column: supplementary cards */}
            <div className="flex flex-col gap-6 lg:max-w-[320px]">
              {SIDEBAR_CARDS.map((card) => (
                <Card key={card.title} className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold">
                      {card.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {card.description}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="pt-0">
                    <RainbowButton variant="outline" className="w-full">
                      {card.cta}
                    </RainbowButton>
                  </CardFooter>
                </Card>
              ))}

              {/* Contact Us card */}
              <Card className="border-border bg-card relative overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-base font-semibold pr-12">
                    Contact Us
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Not sure which plan is right for you? Give us a call.
                  </CardDescription>
                  <a
                    href="tel:+918929208062"
                    className="text-xl font-bold text-primary hover:underline mt-2"
                  >
                    +91 89292 08062
                  </a>
                </CardHeader>
                <div
                  className="absolute bottom-0 right-0 text-muted-foreground/30"
                  aria-hidden
                >
                  <Headset className="h-24 w-24" strokeWidth={1} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </PageContent>
      <Footer />
    </main>
  );
}
