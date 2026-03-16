import { getBlogPosts, Post } from "@/lib/blog";
import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/components/icons";

type ArticleWithCategory = Post & {
  category?: string;
};

// Helper to get category from post
const getCategory = (post: Post): string => {
  const categories: Record<string, string> = {
    "introducing-acme-ai": "INSIDE PROWPLUS",
  };
  return categories[post.slug] || "DESIGN";
};

// Sample articles for demonstration if needed
const sampleArticles = [
    {
        slug: "motion-design-ux-1",
        title: "Motion design isn't just eye candy; it's UX infrastructure",
        category: "DESIGN",
        summary: "Exploring how motion design enhances user experience and interaction.",
        author: "ProwPlus Team",
        publishedAt: "2024-01-15",
        image: "/introducing.png",
      },
    {
    slug: "motion-design-ux",
    title: "Motion design isn't just eye candy; it's UX infrastructure",
    category: "DESIGN",
    summary: "Exploring how motion design enhances user experience and interaction.",
    author: "ProwPlus Team",
    publishedAt: "2024-01-15",
    image: "/introducing.png",
  },
  {
    slug: "webflow-cloud-extends",
    title: "How Webflow Cloud extends static publishing into full-stack apps",
    category: "STRATEGY",
    summary: "Understanding Webflow Cloud's capabilities for modern web applications.",
    author: "ProwPlus Team",
    publishedAt: "2024-01-12",
    image: "/dashboard.png",
  },
  {
    slug: "manage-clients-webflow",
    title: "How to manage clients in Webflow: A guide to seamless agency-client collaboration",
    category: "STRATEGY",
    summary: "Best practices for managing client relationships in Webflow projects.",
    author: "ProwPlus Team",
    publishedAt: "2024-01-10",
    image: "/introducing.png",
  },
  {
    slug: "webflow-enterprise-trust",
    title: "Balancing trust, access, and control on Webflow Enterprise",
    category: "INSIDE PROWPLUS",
    summary: "Insights into managing enterprise-level permissions and workflows.",
    author: "ProwPlus Team",
    publishedAt: "2024-01-08",
    image: "/dashboard.png",
  },
];

// Popular article data
const popularArticleData = {
  slug: "webflow-conf-2025",
  title: "Webflow Conf 2025: An invitation to play",
  description: "The future of the web will be fueled by creativity, built for AI, and powered by Webflow",
  authors: "By Linda Tong, Rachel Wolan",
  publishedAt: "2024-01-20",
};

export default async function PopularArticle() {
  const allPosts = await getBlogPosts();
  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Combine real posts with sample articles if needed
  type Article = Post & { category?: string; source?: string };
  let articleList: Article[] = [...sortedPosts];
  
  // Add sample articles if we don't have enough posts
  if (articleList.length < 4) {
    const existingSlugs = new Set(articleList.map(p => p.slug));
    const newSamples = sampleArticles
      .filter(sample => !existingSlugs.has(sample.slug))
      .slice(0, 4 - articleList.length)
      .map(sample => ({
        ...sample,
        source: "",
      })) as Article[];
    articleList.push(...newSamples);
  }

  // Get 3 articles for the left side (skip the first one which might be used for popular)
  const leftArticles = articleList.slice(1, 4);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 mt-16">
      {/* Left Side - Article List */}
      <div className="space-y-0">
        {leftArticles.map((article, index) => (
          <div key={article.slug}>
            <Link
              href={`/blog/${article.slug}`}
              className="block group hover:bg-accent/50 transition-colors rounded-md px-2 -mx-2"
            >
              <div className="flex gap-4 py-4">
                {/* Thumbnail Image */}
                <div className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-muted">
                  {article.image ? (
                    <Image
                      src={article.image}
                      alt={article.title}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
                  )}
                </div>
                
                {/* Article Content */}
                <div className="flex-1 min-w-0 flex flex-col justify-center gap-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {getCategory(article)}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                </div>
              </div>
            </Link>
            {index < leftArticles.length - 1 && (
              <hr className="border-border my-0" />
            )}
          </div>
        ))}
      </div>

      {/* Right Side - Popular Article */}
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-6">Popular</h2>
        
        {/* Large Featured Card with Gradient */}
        <Link href={`/blog/${popularArticleData.slug}`} className="block group">
          <div className="relative rounded-lg overflow-hidden mb-6 h-[280px] md:h-[320px]">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500" />
            
            {/* Content on Card */}
            <div className="relative h-full flex items-center justify-center p-8">
              <div className="flex items-center gap-4">
                {/* Logo */}
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Icons.logo className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
                
                {/* Text */}
                <h3 className="text-3xl md:text-4xl font-bold text-white">
                  ProwPlus Conf 2025
                </h3>
              </div>
            </div>
          </div>

          {/* Article Details Below Card */}
          <div className="space-y-3">
            <h4 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
              {popularArticleData.title}
            </h4>
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              {popularArticleData.description}
            </p>
            <p className="text-sm text-muted-foreground">
              {popularArticleData.authors}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
