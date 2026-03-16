import React from "react";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { 
  ShoppingBag, 
  Factory, 
  Film, 
  Building, 
  GraduationCap, 
  Code, 
  Utensils, 
  UserCircle, 
  TrendingUp 
} from "lucide-react";

const ListItem = React.forwardRef(({ className, title, children, icon: Icon, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "flex items-start gap-3 block select-none space-y-1 text-lg rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          {Icon && (
            <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary">
              <Icon className="w-full h-full" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="text-md mb-2 font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm md:text-base leading-snug text-muted-foreground">
              {children}
            </p>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});

ListItem.displayName = "ListItem";

const industries = [
  { href: "/industries/retail", title: "Retail", description: "Transform retail operations with AI-powered solutions for inventory and customer experience.", icon: ShoppingBag },
  { href: "/industries/manufacturing", title: "Manufacturing", description: "Optimize manufacturing processes with intelligent automation and quality control.", icon: Factory },
  { href: "/industries/agency-media", title: "Agency & Media", description: "Streamline creative workflows and media management with AI-driven tools.", icon: Film },
  { href: "/industries/construction", title: "Construction", description: "Manage construction projects efficiently with smart scheduling and resource planning.", icon: Building },
  { href: "/industries/education", title: "Education", description: "Enhance learning experiences with AI-powered educational tools and analytics.", icon: GraduationCap },
  { href: "/industries/software-technology", title: "Software & Technology", description: "Accelerate development and innovation with cutting-edge AI technology solutions.", icon: Code },
  { href: "/industries/food-beverage", title: "Food & Beverage", description: "Optimize food service operations with intelligent inventory and supply chain management.", icon: Utensils },
  { href: "/industries/hr", title: "HR", description: "Streamline human resources processes with AI-powered recruitment and employee management.", icon: UserCircle },
  { href: "/industries/finance", title: "Finance", description: "Enhance financial operations with intelligent analytics and automated accounting solutions.", icon: TrendingUp },
];

export default function NavIndustries() {
  return (
    <ul className={`grid gap-3 p-6 md:w-[600px] lg:w-[900px] xl:w-[1000px] lg:grid-cols-[.75fr_1fr_1fr_1fr]`}>
      <li className="row-span-3 navigation-menu-item">
        <NavigationMenuLink asChild>
          <Link className="flex h-full w-full select-none flex-col justify-end rounded-md bg-primary/10 from-muted/50 to-muted p-6 no-underline focus:shadow-md"
            href="/industries"
          >
            <div className="mb-2 mt-4 text-2xl font-medium">
              Industries
            </div>
            <p className="text-lg leading-tight text-muted-foreground">
              Explore solutions tailored for your industry.
            </p>
          </Link>
        </NavigationMenuLink>
      </li>
      {industries.map((industry, index) => (
        <ListItem
          key={index}
          href={industry.href}
          title={industry.title}
          icon={industry.icon}
          className="hover:bg-primary/10"
        >
          {industry.description}
        </ListItem>
      ))}
    </ul>
  );
}
