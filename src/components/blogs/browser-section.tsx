import { getBlogPosts, Post } from "@/lib/blog";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

type ArticleWithCategory = Post & {
  category?: string;
  source?: string;
};

// Helper to get category from post
const getCategory = (post: Post): string => {
  const categories: Record<string, string> = {
    "introducing-acme-ai": "INSIDE PROWPLUS",
  };
  return categories[post.slug] || "DEVELOPMENT";
};

// Sample articles for demonstration if needed
const sampleArticles: ArticleWithCategory[] = [
  {
    slug: "webflow-code-components",
    title: "How developers are building in Webflow with code components",
    category: "DEVELOPMENT",
    summary: "Exploring code components in Webflow development.",
    author: "Zach Plata",
    publishedAt: "2024-01-15",
    image: "/introducing.png",
  },
  {
    slug: "webflow-argentina-official",
    title: "Es oficial: Webflow llega a la Argentina",
    category: "INSIDE WEBFLOW",
    summary: "Webflow announces its expansion to Argentina.",
    author: "Webflow Team",
    publishedAt: "2024-01-14",
    image: "/dashboard.png",
  },
  {
    slug: "webflow-argentina",
    title: "It's official: Webflow is opening an office in Argentina",
    category: "INSIDE WEBFLOW",
    summary: "Webflow expands its presence with a new office in Argentina.",
    author: "Webflow Team",
    publishedAt: "2024-01-13",
    image: "/dashboard.png",
  },
  {
    slug: "ai-localization-strategy",
    title: "Beyond the prompt: Why successful AI localization requires a strategy",
    category: "STRATEGY",
    summary: "Understanding AI localization strategies for global markets.",
    author: "Diana Voroniak",
    publishedAt: "2024-01-12",
    image: "/introducing.png",
  },
  {
    slug: "meet-jon-saxton",
    title: "Meet the team: How curiosity and community brought Jon Saxton to Webflow",
    category: "INSIDE WEBFLOW",
    summary: "A story about team member Jon Saxton's journey.",
    author: "Deniz Gultekin",
    publishedAt: "2024-01-11",
    image: "/author.jpg",
  },
  {
    slug: "webflow-cms-api",
    title: "Expose your Webflow CMS with a simple API",
    category: "DEVELOPMENT",
    summary: "Learn how to expose Webflow CMS data through an API.",
    author: "Raymond Camden",
    publishedAt: "2024-01-10",
    image: "/dashboard.png",
  },
  {
    slug: "lilt-enterprise-ai",
    title: "Building brand-aware global websites: LILT's enterprise AI strategy",
    category: "STRATEGY",
    summary: "Exploring LILT's enterprise AI approach for global websites.",
    author: "Michael Nevitt",
    publishedAt: "2024-01-09",
    image: "/introducing.png",
  },
  {
    slug: "conversion-optimization",
    title: "Turn traffic into revenue: Expert website conversion optimization strategies",
    category: "STRATEGY",
    summary: "Expert tips for optimizing website conversions.",
    author: "Webflow Team",
    publishedAt: "2024-01-08",
    image: "/dashboard.png",
  },
];

// Blog Card Component for Grid
function BrowseCard({ article }: { article: ArticleWithCategory }) {
  const category = getCategory(article);
  
  return (
    <Link href={`/blog/${article.slug}`} className="block group">
      <div className="bg-background rounded-lg overflow-hidden border-none hover:shadow-lg transition-all duration-200">
        {/* Image Section */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-muted">
          {article.image ? (
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
          )}
        </div>
        
        {/* Content Section */}
        <div className="p-4 space-y-2">
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            {category} By {article.author}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default async function BrowserSection() {
  const allPosts = await getBlogPosts();
  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Combine real posts with sample articles if needed
  let articleList: ArticleWithCategory[] = [...sortedPosts];
  
  // Add sample articles if we don't have enough posts
  if (articleList.length < 8) {
    const existingSlugs = new Set(articleList.map(p => p.slug));
    const newSamples = sampleArticles
      .filter(sample => !existingSlugs.has(sample.slug))
      .slice(0, 8 - articleList.length);
    articleList.push(...newSamples);
  }

  // Get up to 8 articles for the grid
  const displayArticles = articleList.slice(0, 8);

  return (
    <div>
      {/* Header with Title and Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Browse all</h2>
        <div className="relative w-full sm:w-auto sm:min-w-[350px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-6 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for an article"
            className="pl-9 h-12 w-full sm:w-auto border-0 border-b-2 rounded-none"
            style={{ borderColor: "#6A86C6", borderBottomWidth: "2px", height: "60px", width: "100%", boxShadow: "none" }}
          />
        </div>
      </div>
      <hr className="mt-0 mb-8" style={{ marginTop: "-16.7px" }} />

      {/* Grid of Blog Cards - 2 rows of 4 columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayArticles.map((article) => (
          <BrowseCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
