import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import BlogFilter from "@/components/blog-filter";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import PageContent from "@/components/page-content";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import LatestArticles from "@/components/blogs/latest-articles";
import { FeaturedArticle } from "@/components/blogs/featured-article";
import PopularArticles from "@/components/blogs/popular-article";  
import SubscribeSection from "@/components/blogs/subscribe-section";
import InspirationSection from "@/components/blogs/inspiration";
import BrowserSection from "@/components/blogs/browser-section";
import EbookSection from "@/components/blogs/ebook-section";

export default function BlogsPage() {
  return (
    <main>
      <Header />
      <PageContent>
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-7xl">
        <AnimatedGradientText className="text-md text-left mb-6">Prowplus Blogs</AnimatedGradientText>
        <h1 className="text-6xl text-left font-bold">Stories, insights, <br />and advice</h1><br />
        <p className="text-muted-foreground text-left text-lg">
          Transform how you build & grow your business with AI-First Workspace.
        </p>
        <br />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <BlogFilter />
          <div className="relative w-full sm:w-auto sm:min-w-[350px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-6 text-muted-foreground" />
            <Input
              type="search"
              placeholder="what would you like to read about?"
              className="pl-9 h-12 w-full sm:w-auto border-0 border-b-2 rounded-none"
             style={{ borderColor: "#6A86C6", borderBottomWidth: "2px", width: "100%", boxShadow: "none" }}
            />
          </div>
        </div>
        <hr className="mt-0 mb-8" style={{ marginTop: "-16.7px" }} />
        
        <LatestArticles />
        <FeaturedArticle />
        <PopularArticles />
        <SubscribeSection /> 
        <InspirationSection />
        <BrowserSection />
        <EbookSection />  
        </div>
      </PageContent>
      <Footer />
    </main>
  );
}
