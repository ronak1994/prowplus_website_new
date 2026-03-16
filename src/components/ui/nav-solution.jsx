import React from "react";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { 
  MessageSquare, 
  Megaphone, 
  Users, 
  FolderKanban, 
  UserCircle, 
  DollarSign, 
  Package, 
  Warehouse, 
  BarChart3 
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

const solutions = [
  { href: "/solutions/communication-storage", title: "Communication & Storage", description: "Streamline communication and manage data storage efficiently.", icon: MessageSquare },
  { href: "/solutions/content-marketing", title: "Content & Marketing", description: "Create and manage marketing content with AI-powered tools.", icon: Megaphone },
  { href: "/solutions/sales-crm", title: "Sales & CRM", description: "Streamline sales processes and manage customer relationships.", icon: Users },
  { href: "/solutions/teams-project", title: "Teams & Project", description: "Organize teams and track projects with intelligent collaboration tools.", icon: FolderKanban },
  { href: "/solutions/hr-payroll", title: "HR & Payroll", description: "Manage human resources and payroll processes seamlessly.", icon: UserCircle },
  { href: "/solutions/finance-accounting", title: "Finance & Accounting", description: "Handle financial operations and accounting with precision.", icon: DollarSign },
  { href: "/solutions/product-lifecycle", title: "Product Lifecycle", description: "Manage products from conception to end-of-life efficiently.", icon: Package },
  { href: "/solutions/warehouse-inventory", title: "Warehouse & Inventory", description: "Optimize warehouse operations and inventory management.", icon: Warehouse },
  { href: "/solutions/replenishment-analytics", title: "Replenishment & Analytics", description: "Make data-driven decisions for inventory replenishment and analytics.", icon: BarChart3 },
];

export default function NavSolution() {
  return (
    <ul className={`grid gap-3 p-6 md:w-[600px] lg:w-[900px] xl:w-[1000px] lg:grid-cols-[.75fr_1fr_1fr_1fr]`}>
      <li className="row-span-3 navigation-menu-item">
      <NavigationMenuLink asChild>
      <Link className="flex h-full w-full select-none flex-col justify-end rounded-md bg-primary/10 from-muted/50 to-muted p-6 no-underline focus:shadow-md"
            href="/solutions"
                    >
                      <div className="mb-2 mt-4 text-2xl font-medium">
              Solutions
                      </div>
                      <p className="text-lg leading-tight text-muted-foreground">
              Explore our comprehensive AI-powered solutions for your business.
                      </p>
                    </Link>
        </NavigationMenuLink>
        </li>
      {solutions.map((solution, index) => (
          <ListItem
          key={index}
          href={solution.href}
          title={solution.title}
          icon={solution.icon}
                  className="hover:bg-primary/10"
                >
          {solution.description}
                </ListItem>
      ))}
      </ul>
  );
}