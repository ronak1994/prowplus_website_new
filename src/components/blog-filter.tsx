"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState } from "react";

const categories = [
  "All",
  "Education",
  "Engineering",
  "Workflows",
  "Insights",
  "Strategy",
  "Case Study",
];

export default function BlogFilter() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Badge
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          className={cn(
            "cursor-pointer transition-colors",
            selectedCategory === category
              ? "bg-primary text-primary-foreground"
              : "hover:bg-accent hover:text-accent-foreground"
          )}
          onClick={() =>
            setSelectedCategory(
              selectedCategory === category ? null : category
            )
          }
        >
          {category}
        </Badge>
      ))}
    </div>
  );
}
