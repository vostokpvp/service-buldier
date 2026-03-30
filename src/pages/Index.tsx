import { useRef } from "react";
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
    </div>
  );
};

export default Index;
