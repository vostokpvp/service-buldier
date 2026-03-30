import { motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { formatCurrency, type PricingTotals, type SelectedService } from "@/data/services";

interface SummaryBlockProps {
  cart: SelectedService[];
  totals: PricingTotals;
  onRemove: (index: number) => void;
  onAddMore: () => void;
}

const SummaryBlock = ({ cart, totals, onRemove, onAddMore }: SummaryBlockProps) => {
  if (cart.length === 0) {
    return (
      <div className="glass-panel p-8 text-center">
        <p className="mb-4 text-muted-foreground">No services added yet.</p>
        <button
          onClick={onAddMore}
          className="inline-flex items-center gap-2 rounded-[1rem] bg-gradient-primary px-6 py-3 font-medium text-primary-foreground"
        >
          <Plus className="h-4 w-4" />
          Add a service
        </button>
      </div>
    );
  }

  return (
    <section className="space-y-5">
      <div className="glass-panel overflow-hidden">
        <div className="border-b border-border/70 px-6 py-5">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Package summary
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="text-3xl font-bold leading-tight">Everything selected in one clean quote</h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                The package card below is the exact snapshot your client is sending: services,
                parameters, add-ons, old total, final total, and savings.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-[1rem] border border-border/70 bg-secondary/40 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Services</p>
                <p className="mt-2 text-2xl font-bold">{cart.length}</p>
              </div>
              <div className="rounded-[1rem] border border-border/70 bg-secondary/40 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Final total</p>
                <p className="mt-2 text-2xl font-bold text-gradient">{formatCurrency(totals.finalPrice)}</p>
              </div>
              <div className="rounded-[1rem] border border-border/70 bg-secondary/40 px-4 py-3 col-span-2 sm:col-span-1">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Savings</p>
                <p className="mt-2 text-2xl font-bold text-discount">{formatCurrency(totals.savings)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 px-6 py-6">
          {cart.map((item, index) => (
            <motion.article
              key={`${item.categoryId}-${index}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="overflow-hidden rounded-[1.45rem] border border-border/70 bg-secondary/25"
            >
              <div className="flex flex-col gap-4 border-b border-border/70 px-5 py-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs uppercase tracking-[0.18em] text-primary">{item.serviceName}</p>
                  <h4 className="mt-2 text-2xl font-bold">
                    {item.icon} {item.categoryName}
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {item.categoryDescription}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-[1rem] border border-primary/20 bg-primary/10 px-4 py-3 text-right">
                    <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Current</p>
                    <p className="mt-1 text-2xl font-bold text-gradient">
                      {formatCurrency(item.totals.finalPrice)}
                    </p>
                  </div>
                  <button
                    onClick={() => onRemove(index)}
                    className="rounded-full border border-border/70 p-2 text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
                    aria-label={`Remove ${item.categoryName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid gap-5 px-5 py-5 xl:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Parameters
                  </p>
                  <div className="space-y-3">
                    {item.parameterSelections.map((parameter) => (
                      <div
                        key={parameter.parameterId}
                        className="flex flex-col gap-2 rounded-[1rem] border border-border/70 bg-card/60 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="font-semibold">{parameter.parameterName}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{parameter.label}</p>
                        </div>

                        <div className="text-left sm:text-right">
                          {parameter.discountPercent > 0 && (
                            <p className="text-xs line-through text-old-price">
                              {formatCurrency(parameter.basePrice)}
                            </p>
                          )}
                          <p className="text-lg font-bold">{formatCurrency(parameter.finalPrice)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  {item.selectedAddons.length > 0 && (
                    <div className="rounded-[1rem] border border-border/70 bg-card/60 px-4 py-4">
                      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                        Extras
                      </p>
                      <div className="space-y-2">
                        {item.selectedAddons.map((addon) => (
                          <div
                            key={addon.id}
                            className="flex items-center justify-between gap-3 rounded-[0.9rem] border border-border/60 bg-secondary/35 px-3 py-3 text-sm"
                          >
                            <span className="text-muted-foreground">{addon.name}</span>
                            <span className="font-semibold">{formatCurrency(addon.price)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-[1rem] border border-primary/20 bg-primary/10 px-4 py-4">
                    <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
                      <span>Old price</span>
                      <span className={item.totals.savings > 0 ? "line-through text-old-price" : ""}>
                        {formatCurrency(item.totals.basePrice)}
                      </span>
                    </div>
                    <div className="mt-4 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Current price</p>
                        <p className="text-3xl font-bold text-gradient">
                          {formatCurrency(item.totals.finalPrice)}
                        </p>
                      </div>
                      {item.totals.savings > 0 && (
                        <div className="rounded-[0.95rem] bg-discount/15 px-3 py-2 text-right">
                          <p className="text-[11px] uppercase tracking-[0.14em] text-discount">
                            Saved
                          </p>
                          <p className="text-lg font-bold text-discount">
                            {formatCurrency(item.totals.savings)}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="glass-panel px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Final package total
            </p>
            <div className="mt-3 flex flex-wrap items-end gap-4">
              {totals.savings > 0 && (
                <span className="text-lg text-old-price line-through">
                  {formatCurrency(totals.basePrice)}
                </span>
              )}
              <span className="text-5xl font-bold text-gradient">
                {formatCurrency(totals.finalPrice)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {totals.savings > 0 && (
              <div className="rounded-[1rem] border border-discount/30 bg-discount/15 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.16em] text-discount">You save</p>
                <p className="mt-1 text-2xl font-bold text-discount">{formatCurrency(totals.savings)}</p>
              </div>
            )}
            <button
              onClick={onAddMore}
              className="inline-flex items-center justify-center gap-2 rounded-[1rem] border border-dashed border-border px-5 py-4 font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Plus className="h-4 w-4" />
              Add another service
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SummaryBlock;
