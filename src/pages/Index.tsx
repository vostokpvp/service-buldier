import { useRef } from "react";
import { Link } from "react-router-dom";
import { Settings } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import ServiceBuilder from "@/components/ServiceBuilder";

const Index = () => {
  const builderRef = useRef<HTMLDivElement>(null);

  const scrollToBuilder = () => {
    builderRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onStart={scrollToBuilder} />
      <div ref={builderRef}>
        <ServiceBuilder />
      </div>
      <footer className="py-8 px-4 border-t border-border">
        <div className="container max-w-4xl mx-auto flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Service Builder
          </p>
          <Link
            to="/admin"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Settings className="w-3.5 h-3.5" /> Admin Panel
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default Index;
