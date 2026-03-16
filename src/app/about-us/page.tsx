import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import PageContent from "@/components/page-content";

export default function AboutUsPage() {
  return (
    <main>
      <Header />
      <PageContent>
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <h2 className="text-xl font-bold text-foreground shrink-0 md:w-1/3">About Prowplus</h2>
            <p className="text-muted-foreground md:flex-1 text-4xl" style={{ lineHeight: '1.5' }}>
              Bring the power of AI into everyday business workflows in a way that is practical, seamless, and measurable.
            <br />
            </p>
          </div>

          <section className="mt-12 w-full">
            <div className="relative w-full max-h-[500px] rounded-xl overflow-hidden bg-muted">
              <img
                src="/about-banner.png"
                alt="ProwPlus team collaborating"
                className="w-full h-full max-h-[500px] object-cover object-center"
              />
            </div>
          </section>

          {/* Staggered text + image section */}
          <section className="mt-20 w-full space-y-16 md:space-y-24">
            {/* Row 1: Text left, two images right (single row on desktop) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="order-2 lg:order-1">
                <p className="text-foreground text-lg leading-relaxed">
                  As we integrated AI into workflows, built smart templates, and expanded our platform beyond our initial vision, we kept growing. It is through this journey that the ProwPlus AI-native workspace was born—practical, seamless, and built to make teams 10x more effective.
                </p>
              </div>
              <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-muted">
                  <img
                    src="/author.jpg"
                    alt="ProwPlus team"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-muted">
                  <img
                    src="/about-banner.png"
                    alt="ProwPlus collaboration"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Large image left, text right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                <img
                  src="/about-banner.png"
                  alt="ProwPlus workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <p className="text-foreground text-lg leading-relaxed">
                  Today, ProwPlus continues to fuel growth by evolving into a multi-product suite—giving teams and companies the tools to turn their work vision into reality with AI that fits into everyday workflows.
                </p>
                <p className="text-foreground text-lg leading-relaxed">
                  We’re building the workspace where AI is native, not bolted on. <strong className="font-semibold">We’re only just getting started.</strong>
                </p>
              </div>
            </div>
          </section>

          {/* Vision statement */}
          <section className="mt-20 md:mt-28 py-12 md:py-16 border-t border-b border-border">
            <p className="text-xl text-muted-foreground mb-4">Our Vision</p>
            <h2 className="text-foreground md:flex-1 text-6xl">
              Our vision is to build the world&apos;s most powerful AI workspace.
            </h2>
          </section>
        </div>
      </PageContent>
      <Footer />
    </main>
  );
}
