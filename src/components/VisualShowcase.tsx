import { motion } from "framer-motion";
import { siteContent } from "@/data/services";

const VisualShowcase = () => {
  return (
    <section className="px-4 pb-8 pt-2 md:pb-12">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Why it converts better
          </p>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            Clear pricing, stronger visuals, and a faster request flow
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {siteContent.visualCards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="glass-panel overflow-hidden p-4"
            >
              <img
                src={card.image}
                alt={card.title}
                className="mb-4 h-52 w-full rounded-[1.2rem] border border-border/60 object-cover"
              />
              <h3 className="text-xl font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {card.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisualShowcase;
