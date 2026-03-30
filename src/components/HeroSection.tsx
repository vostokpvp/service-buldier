import { motion } from "framer-motion";
import { ArrowDown, Settings, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { siteContent } from "@/data/services";
import ThemeToggle from "./ThemeToggle";

interface HeroSectionProps {
  onStart: () => void;
}

const heroStats = siteContent.heroStats;
const [heroTitleLead, heroTitleAccent] = siteContent.heroTitle.split(" in ");

const HeroSection = ({ onStart }: HeroSectionProps) => {
  return (
    <section className="relative overflow-hidden px-4 pb-12 pt-5 md:pb-16 md:pt-6">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 section-grid opacity-20" />

      <div className="container relative z-10 mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 rounded-[1.5rem] border border-border/60 bg-card/55 px-3 py-3 shadow-soft backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:rounded-full">
          <div className="flex items-center gap-3 px-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary text-lg text-primary-foreground shadow-glow">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">{siteContent.brandName}</p>
              <p className="text-xs text-muted-foreground">
                Editable pricing database + instant savings
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <ThemeToggle className="hidden sm:inline-flex" />
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Settings className="h-4 w-4" />
              Admin
            </Link>
          </div>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary"
            >
              <span className="h-2 w-2 rounded-full bg-primary" />
              {siteContent.heroBadge}
            </motion.span>

            <motion.h1
              className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl xl:text-7xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
            >
              {heroTitleLead}
              {heroTitleAccent && (
                <>
                  <br />
                  <span className="text-gradient">in {heroTitleAccent}</span>
                </>
              )}
            </motion.h1>

            <motion.p
              className="mb-8 max-w-xl text-lg leading-8 text-muted-foreground md:text-xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              {siteContent.heroDescription}
            </motion.p>

            <motion.div
              className="mb-10 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
            >
              <motion.button
                onClick={onStart}
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-glow"
              >
                Start building
                <ArrowDown className="h-5 w-5" />
              </motion.button>

              <a
                href="#summary"
                className="inline-flex items-center justify-center gap-3 rounded-2xl border border-border/70 bg-card/65 px-7 py-4 text-base font-semibold text-foreground shadow-soft backdrop-blur-xl transition-colors hover:bg-card"
              >
                See package summary
              </a>
            </motion.div>

            <motion.div
              className="grid gap-3 sm:grid-cols-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="soft-panel px-5 py-4">
                  <p className="text-2xl font-bold font-heading text-foreground">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="glass-panel relative overflow-hidden p-4 sm:p-6"
          >
            <div className="absolute inset-0 bg-gradient-hero opacity-80" />
            <div className="relative grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="overflow-hidden rounded-[1.25rem] border border-border/70 bg-secondary/70 p-4">
                <img
                  src="/media/package-stack.svg"
                  alt="Illustration of a service package builder dashboard"
                  className="h-full w-full rounded-[1rem] object-cover"
                />
              </div>

              <div className="space-y-4">
                {siteContent.visualCards.slice(0, 2).map((card) => (
                  <div key={card.title} className="soft-panel overflow-hidden p-3">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="mb-3 h-28 w-full rounded-[1rem] object-cover"
                    />
                    <p className="font-semibold">{card.title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-4 flex justify-end sm:hidden">
          <ThemeToggle />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
