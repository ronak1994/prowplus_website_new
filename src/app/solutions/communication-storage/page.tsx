import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import PageContent from "@/components/page-content";

export default function CommunicationStoragePage() {
  return (
    <main>
      <Header />
      <PageContent>
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl font-bold text-center mb-4">Communication & Storage</h1>
          <p className="text-muted-foreground text-center">Content for Communication & Storage will go here.</p>
        </div>
      </PageContent>
      <Footer />
    </main>
  );
}
