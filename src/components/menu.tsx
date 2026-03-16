"use client";

import Link from "next/link";
import * as React from "react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import NavSolution from "@/components/ui/nav-solution";
import NavIndustries from "@/components/ui/nav-industries";

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
     
      <NavigationMenuItem> 
        <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavSolution />
        </NavigationMenuContent>
      </NavigationMenuItem>
        
      <NavigationMenuItem> 
        <NavigationMenuTrigger>Industries</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavIndustries />
        </NavigationMenuContent>
      </NavigationMenuItem>
     
      <NavigationMenuLink asChild>
          <Link
            href="/pricing"
            className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 !text-lg font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 nav-link-text"
          >
            Pricing
                    </Link>
        </NavigationMenuLink>

        <NavigationMenuLink asChild>
          <Link
            href="/blogs"
            className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 !text-lg font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 nav-link-text"
          >
            Resources
          </Link>
        </NavigationMenuLink>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

