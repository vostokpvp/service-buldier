import { motion } from "framer-motion";
import { Trash2, Plus } from "lucide-react";
import { type SelectedService, calculatePrice } from "@/data/services";
import { getStoredServices } from "@/hooks/useServices";

interface SummaryBlockProps {
  cart: SelectedService[];
  onRemove: (index: number) => void;
  onAddMore: () => void;
}

function getCartItemDetails(item: SelectedService) {
  const services = getStoredServices();
  const service = services.find((s) => s.id === item.serviceId);
  const category = service?.categories.find((c) => c.id === item.categoryId);
  if (!category) return null;

  let totalBase = 0;
  let totalFinal = 0;

  const lines = category.parameters.map((param) => {
    const tierIndex = item.parameterSelections[param.id] || 0;
    if (!param.tiers) return null;
    const calc = calculatePrice(param.tiers, tierIndex);
    totalBase += calc.basePrice;
    totalFinal += calc.finalPrice;
    return { ...calc, name: param.name };
  }).filter(Boolean);

  return {
    serviceName: service?.name || "",
    categoryName: category.name,
    icon: category.icon,
    lines,
    totalBase,
    totalFinal,
    savings: totalBase - totalFinal,
  };
}

const SummaryBlock = ({ cart, onRemove, onAddMore }: SummaryBlockProps) => {
  const allDetails = cart.map(getCartItemDetails).filter(Boolean);
  const grandBase = allDetails.reduce((s, d) => s + (d?.totalBase || 0), 0);
  const grandFinal = allDetails.reduce((s, d) => s + (d?.totalFinal || 0), 0);
  const grandSavings = grandBase - grandFinal;

  if (cart.length === 0) {
    return (
      <div className="p-8 rounded-xl bg-card border border-border shadow-card text-center">
        <p className="text-muted-foreground mb-4">No services added yet.</p>
        <button
          onClick={onAddMore}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-medium"
        >
          <Plus className="w-4 h-4" /> Add a Service
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {allDetails.map((detail, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-5 rounded-xl bg-card border border-border shadow-card"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold font-heading">
                {detail!.icon} {detail!.categoryName}
              </h4>
              <span className="text-xs text-muted-foreground">
                {detail!.serviceName}
              </span>
            </div>
            <button
              onClick={() => onRemove(i)}
              className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {detail!.lines.map((line: any, j: number) => (
            <div
              key={j}
              className="flex items-center justify-between py-2 border-t border-border text-sm"
            >
              <span className="text-muted-foreground">
                {line.name} ({line.label})
              </span>
              <div className="flex items-center gap-2">
                {line.discountPercent > 0 && (
                  <span className="line-through text-old-price text-xs">
                    ${line.basePrice}
                  </span>
                )}
                <span className="font-semibold">${line.finalPrice}</span>
              </div>
            </div>
          ))}
        </motion.div>
      ))}

      <div className="p-5 rounded-xl bg-card border border-primary/30 shadow-glow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-muted-foreground">Subtotal</span>
          {grandSavings > 0 && (
            <span className="line-through text-old-price">${grandBase}</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold font-heading">Total</span>
          <span className="text-2xl font-bold text-gradient">${grandFinal}</span>
        </div>
        {grandSavings > 0 && (
          <div className="mt-2 text-right text-sm text-discount font-semibold">
            You save ${grandSavings}!
          </div>
        )}
      </div>

      <button
        onClick={onAddMore}
        className="w-full py-3 rounded-xl border border-dashed border-border text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" /> Add Another Service
      </button>
    </div>
  );
};

export default SummaryBlock;
