import { getBlogPosts, Post } from "@/lib/blog";
import Link from "next/link";

type PostWithCategory = Post & {
  category?: string;
};

// Sample articles for demonstration
const sampleArticles = [
  {
    slug: "webflow-code-components",
    title: "How developers are building in Webflow with code components",
    category: "DEVELOPMENT",
    summary: "Explore how developers leverage code components to enhance Webflow projects.",
    author: "ProwPlus Team",
    publishedAt: "2024-01-15",
  },
  {
    slug: "ai-localization-strategy",
    title: "Beyond the prompt: Why successful AI localization requires a strategy",
    category: "STRATEGY",
    summary: "Understanding the strategic approach to AI localization for global markets.",
    author: "ProwPlus Team",
    publishedAt: "2024-01-12",
  },
  {
    slug: "meet-team-jon-saxton",
    title: "Meet the team: How curiosity and community brought Jon Saxton to Webflow",
    category: "INSIDE PROWPLUS",
    summary: "A deep dive into the journey of our team member and their passion for community.",
    author: "ProwPlus Team",
    publishedAt: "2024-01-10",
  },
  
];

const getCategory = (post: Post | typeof sampleArticles[0]): string => {
  const categories: Record<string, string> = {
    "introducing-acme-ai": "INSIDE PROWPLUS",
  };
  // Check if post has category property or use slug mapping
  if ("category" in post && post.category) {
    return post.category;
  }
  return categories[post.slug] || "DEVELOPMENT";
};

// Helper function to split title for featured card display
const splitTitle = (title: string, splitIndex: number = 6) => {
  const words = title.split(" ");
  const firstPart = words.slice(0, splitIndex).join(" ");
  const secondPart = words.slice(splitIndex).join(" ");
  return { firstPart: firstPart || title, secondPart };
};

export default async function LatestArticles() {
  const allPosts = await getBlogPosts();
  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Combine real posts with sample articles if needed
  type Article = Post & { category?: string; source?: string };
  const allArticles: Article[] = [...sortedPosts];
  
  // Add sample articles if we don't have enough posts
  if (allArticles.length < 5) {
    const existingSlugs = new Set(allArticles.map(p => p.slug));
    const newSamples = sampleArticles
      .filter(sample => !existingSlugs.has(sample.slug))
      .slice(0, 5 - allArticles.length)
      .map(sample => ({
        ...sample,
        image: undefined,
        source: "",
      })) as Article[];
    allArticles.push(...newSamples);
  }

  // Re-sort after adding samples
  const finalSorted = allArticles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const featuredPost = finalSorted[0];
  const latestPosts = finalSorted.slice(1, 5);

  if (!featuredPost) {
    return null;
  }

  const { firstPart, secondPart } = splitTitle(featuredPost.title);

  return (
    <div className="mt-12">
      {/* Main Section Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Latest articles</h2>
      <hr className="border-border mb-8" />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Side - Featured Article Card */}
        <div className="relative">
          <Link href={`/blog/${featuredPost.slug}`} className="block group">
            {/* Large dark card */}
            <div className="bg-neutral-900 dark:bg-neutral-950 rounded-lg p-8 md:p-12 min-h-[350px] flex flex-col justify-between relative overflow-hidden mb-6">
              {/* Category at top */}
              <div className="relative z-10">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4 block">
                  {getCategory(featuredPost)}
                </span>
              </div>

              {/* Title split into two parts - first part white, second part primary color */}
              <div className="relative z-10 mt-auto">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 leading-tight">
                  {firstPart}
                </h2>
                {secondPart && (
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
                    {secondPart}
                  </h3>
                )}
              </div>

              {/* Logo/icon in bottom right */}
              <div className="absolute bottom-4 right-4 opacity-20">
                <div className="w-8 h-8 rounded bg-primary"></div>
              </div>
            </div>
          </Link>
        </div>

        {/* Right Side - Latest Articles List */}
        <div>
         
          <div className="space-y-0">
            {latestPosts.length > 0 ? (
              latestPosts.map((post, index) => (
                <div key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block py-4 group hover:bg-accent/50 transition-colors rounded-md px-2 -mx-2"
                  >
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        {getCategory(post)}
                      </span>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                    </div>
                  </Link>
                  {index < latestPosts.length - 1 && (
                    <hr className="border-border my-0" />
                  )}
                </div>
              ))
            ) : (
              <p className="text-muted-foreground py-4">No additional articles available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
