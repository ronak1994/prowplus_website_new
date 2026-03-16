
import Link from "next/link";
import FlickeringGrid from "../magicui/flickering-grid";
import { NeonGradientCard } from "@/components/ui/neon-gradient-card";
import { Globe } from "@/components/ui/globe";
import { Input } from "@/components/ui/input";
import { RainbowButton } from "../magicui/rainbow-button";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaX } from "react-icons/fa6";

export default function Footer() {
  return (
<>
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <NeonGradientCard 
        borderSize={1} 
        className=" w-full relative overflow-hidden custom-gradient-card-footer"
     
        >
        <div className="relative z-10" >
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-white">
             Get Started For Free
            </h2>
            <p className="text-muted-foreground text-lg text-white">
              Prowplus is free to get started. No credit card required. Start your free trial today & only pay if you're satisfied.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Name"
                className="flex-1 text-white placeholder:text-white"
              />
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 text-white placeholder:text-white"
              />
              <RainbowButton variant="outline">Book a demo</RainbowButton>
            </div>
          </div>
        </div>

        {/* Globe - Positioned in bottom right corner with 30% hidden */}
        <div className="absolute bottom-0 right-0 w-[35%] aspect-square translate-x-[30%] translate-y-[45%] pointer-events-none z-0">
          <Globe />
        </div>
      </NeonGradientCard>
    </div>
 
    <footer className="relative overflow-hidden bg-background pb-0 pt-10" style={{marginTop: '-100px'}}>

      {/* Grid Background with Fade Effect */}
      <div className="absolute inset-0 z-0">
        <FlickeringGrid
          className="absolute inset-0 size-full"
          squareSize={3}
          gridGap={3}
          color="#9CBAFF"
          maxOpacity={0.6}
          flickerChance={0.1}
        />
        {/* Gradient mask to fade grid from bottom to top */}
        <div 
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(to top, transparent 0%, rgba(255, 255, 255, 0.3) 30%, rgba(255, 255, 255, 0.7) 60%, rgba(255, 255, 255, 0.95) 85%, rgba(255, 255, 255, 1) 100%)"
          }}
        />
        <div 
          className="absolute inset-0 z-10 dark:hidden"
          style={{
            background: "linear-gradient(to top, transparent 0%, rgba(255, 255, 255, 0.3) 30%, rgba(255, 255, 255, 0.7) 60%, rgba(255, 255, 255, 0.95) 85%, rgba(255, 255, 255, 1) 100%)"
          }}
        />
        <div 
          className="absolute inset-0 z-10 hidden dark:block"
          style={{
            background: "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.3) 30%, rgba(0, 0, 0, 0.7) 60%, rgba(0, 0, 0, 0.95) 85%, rgba(0, 0, 0, 1) 100%)"
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto py-16 sm:px-10 px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 sm:grid-cols-2 mt-8 gap-40">
          <div className="mb-1">
            <span className="flex items-center gap-2">
              <Image src="/pp_icons.png" alt="logo" width={100} height={100} className="w-15 h-15" />
              <span className="font-bold text-xl" style={{ fontWeight: "700" }}>PROWPLUS</span>
          </span>
              <span className="text-muted-foreground text-sm">
               <p className="text-muted-foreground text-sm pt-7">
                Super Charge your business with AI Powered Workspace and Build your future.  Super Charge your business with AI Powered Workspace and Build your future. 
               </p>
               <ul className="flex items-center gap-4 footer-social-links pt-6">
                <li>
                  <Link href="/">
                    <FaLinkedin className="text-xl" />
                  </Link>
                </li>
                <li>
                  <Link href="/">
                    <FaX className="text-xl" />
                  </Link>
                </li>
                <li>
                  <Link href="/">
                    <FaInstagram className="text-xl" />
                  </Link>
                </li>
                <li>
                  <Link href="/">
                    <FaYoutube className="text-xl" />
                  </Link>
                </li>
                <li>
                  <Link href="/">
                    <FaFacebook className="text-xl" />
              </Link>
            </li>
                <li>
                  <Link href="/">
                    <FaWhatsapp className="text-xl" />
              </Link>
            </li>
          </ul>
              </span>
              <hr className="my-5" />
              <div className="mb-1 flex justify-between">
             <div className="mb-1"> <p className="text-muted-foreground text-xs">&copy; 2026 ProwPlus AI. All rights reserved.</p></div>
             
              <div className="mb-1"> <p className="text-muted-foreground text-sm text-right">
                <Link className="text-xs" href="/privacy">Privacy Policy</Link>&nbsp;&nbsp;
                <Link className="text-xs" href="/terms">Terms & Conditions</Link>
                </p></div>
              </div>
          </div>
          <div className="mb-1 grid md:grid-cols-3 lg:grid-cols-3 sm:grid-cols-2 gap-10 footer-links">
           <div className="mb-1">
            <h2 className="font-semibold">Solutions</h2>
            <ul>
              <li>
                <Link href="/solutions/communication-storage">Communication & Storage</Link>
              </li>
              <li>
                <Link href="/solutions/content-marketing">Content & Marketing</Link>
              </li>
              <li>
                <Link href="/solutions/sales-crm">Sales & CRM</Link>
              </li>
              <li>
                <Link href="/solutions/teams-project">Teams & Project</Link>
              </li>
              <li>
                <Link href="/solutions/hr-payroll">HR & Payroll</Link>
              </li>
              <li>
                <Link href="/solutions/finance-accounting">Finance & Accounting</Link>
              </li>
              <li>
                <Link href="/solutions/product-lifecycle">Product Lifecycle</Link>
              </li>
              <li>
                <Link href="/solutions/warehouse-inventory">Warehouse & Inventory</Link>
              </li>
              <li>
                <Link href="/solutions/replenishment-analytics">Replenishment & Analytics</Link>
              </li>
            </ul>
           </div>
           <div className="mb-1">
            <h2 className="font-semibold">Industries</h2>
            <ul>
              <li>
                <Link href="/industries/retail">Retail</Link>
              </li>
              <li>
                <Link href="/industries/manufacturing">Manufacturing</Link>
              </li>
              <li>
                <Link href="/industries/agency-media">Agency & Media</Link>
              </li>
              <li>
                <Link href="/industries/construction">Construction</Link>
              </li>
              <li>
                <Link href="/industries/education">Education</Link>
              </li>
              <li>
                <Link href="/industries/software-technology">Software & Technology</Link>
              </li>
              <li>
                <Link href="/industries/food-beverage">Food & Beverage</Link>
              </li>
              <li>
                <Link href="/industries/hr">HR</Link>
              </li>
              <li>
                <Link href="/industries/finance">Finance</Link>
              </li>
            </ul>
           </div>
           <div className="mb-1">
            <h2 className="font-semibold">Company</h2>
            <ul>
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
              <li>
                <Link href="/mission-vision">Mission & Vision</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
            </ul>
            <br />
            <br />
            <h2 className="font-semibold">Resources</h2>
            <ul>
              <li>
                <Link href="/blogs">Blogs</Link>
              </li>
              <li>
                <Link href="/pricing">Pricing</Link>
              </li>
              <li>
                <Link href="/contact-us">Contact Us</Link>
              </li>
            </ul>
           </div>
          </div>
        </div>
      
       
      </div>
    
      {/* Full Width Bottom Text - Touches Footer Bottom */}
      <div className="relative z-20 w-full flex items-end justify-center m-0 p-0">
        <span className="pointer-events-none w-full text-center bg-clip-text text-6xl leading-none font-semibold whitespace-pre-wrap text-transparent m-0 p-0 bg-gradient-to-b from-primary/32 via-primary/36 to-transparent dark:from-primary/15 dark:via-primary/8">
         Super Charge with ProwPlus AI
        </span>
      </div>
    </footer>
    </>
  );
}
