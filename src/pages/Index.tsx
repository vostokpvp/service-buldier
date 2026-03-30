import { useRef } from "react";
import { Link } from "react-router-dom";
import { Database, Settings2 } from "lucide-react";
import { siteContent } from "@/data/services";
import HeroSection from "@/components/HeroSection";
import ServiceBuilder from "@/components/ServiceBuilder";
import VisualShowcase from "@/components/VisualShowcase";

const Index = () => {
  const builderRef = useRef<HTMLDivElement>(null);

  const scrollToBuilder = () => {
    builderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onStart={scrollToBuilder} />
      <VisualShowcase />

      <div ref={builderRef}>
        <ServiceBuilder />
      </div>

      <footer className="px-4 pb-8 pt-4">
        <div className="container mx-auto max-w-6xl rounded-[1.5rem] border border-border/70 bg-card/60 px-5 py-5 shadow-soft backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-semibold">{siteContent.brandName}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                JSON-powered service catalog, editable pricing, and local lead capture.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm text-muted-foreground">
                <Database className="h-4 w-4 text-primary" />
                Local config database
              </span>
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Settings2 className="h-4 w-4 text-primary" />
                Open admin
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
