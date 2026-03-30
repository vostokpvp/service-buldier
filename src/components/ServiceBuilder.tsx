import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import {
  calculatePrice,
  type Service,
  type ServiceCategory,
  type SelectedService,
} from "@/data/services";
import { getStoredServices } from "@/hooks/useServices";
import StepIndicator from "./StepIndicator";
import SummaryBlock from "./SummaryBlock";
import ContactForm from "./ContactForm";

const STEPS = ["Service", "Category", "Configure", "Summary"];

const ServiceBuilder = () => {
  const services = getStoredServices();
  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [paramSelections, setParamSelections] = useState<Record<string, number>>({});
  const [cart, setCart] = useState<SelectedService[]>([]);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep(1);
  };

  const handleCategorySelect = (category: ServiceCategory) => {
    setSelectedCategory(category);
    const defaults: Record<string, number> = {};
    category.parameters.forEach((p) => {
      defaults[p.id] = 0;
    });
    setParamSelections(defaults);
    setStep(2);
  };

  const handleAddToCart = () => {
    if (!selectedService || !selectedCategory) return;
    const parameterSelections = selectedCategory.parameters.map((p) => {
      const tierIndex = paramSelections[p.id] || 0;
      const calc = calculatePrice(p.tiers!, tierIndex);
      return {
        parameterId: p.id,
        parameterName: p.name,
        selectedTierIndex: tierIndex,
        ...calc,
      };
    });

    const item: SelectedService = {
      serviceId: selectedService.id,
      categoryId: selectedCategory.id,
      categoryName: selectedCategory.name,
      parameterSelections,
      selectedAddons: [],
    };

    setCart((prev) => [...prev, item]);
    setStep(3);
  };

  const handleAddMore = () => {
    setSelectedService(null);
    setSelectedCategory(null);
    setParamSelections({});
    setStep(0);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const slideVariants = {
    enter: { opacity: 0, x: 40 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  return (
    <section id="builder" className="py-20 px-4">
      <div className="container max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold font-heading text-center mb-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Service Builder
        </motion.h2>
        <p className="text-center text-muted-foreground mb-10">
          Select and configure your services
        </p>

        <StepIndicator steps={STEPS} currentStep={step} />

        {step > 0 && step < 3 && (
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        )}

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="services"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {services.map((service) => (
                <motion.button
                  key={service.id}
                  onClick={() => handleServiceSelect(service)}
                  className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-card-hover text-left transition-all duration-200 shadow-card"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-3xl mb-3 block">{service.icon}</span>
                  <h3 className="text-lg font-semibold font-heading mb-1">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </motion.button>
              ))}
            </motion.div>
          )}

          {step === 1 && selectedService && (
            <motion.div
              key="categories"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {selectedService.categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat)}
                  className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-card-hover text-left transition-all duration-200 shadow-card"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-3xl mb-3 block">{cat.icon}</span>
                  <h3 className="text-lg font-semibold font-heading mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {cat.description}
                  </p>
                </motion.button>
              ))}
            </motion.div>
          )}

          {step === 2 && selectedCategory && (
            <motion.div
              key="configure"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="p-6 rounded-xl bg-card border border-border shadow-card">
                <h3 className="text-xl font-semibold font-heading mb-6">
                  {selectedCategory.icon} {selectedCategory.name}
                </h3>

                {selectedCategory.parameters.map((param) => {
                  if (!param.tiers) return null;
                  const currentIndex = paramSelections[param.id] || 0;
                  const pricing = calculatePrice(param.tiers, currentIndex);

                  return (
                    <div key={param.id} className="mb-8 last:mb-0">
                      <label className="block text-sm font-medium text-muted-foreground mb-3">
                        {param.name}
                      </label>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {param.tiers.map((tier, idx) => {
                          const isSelected = currentIndex === idx;
                          const tierPricing = calculatePrice(param.tiers!, idx);
                          return (
                            <button
                              key={idx}
                              onClick={() =>
                                setParamSelections((prev) => ({
                                  ...prev,
                                  [param.id]: idx,
                                }))
                              }
                              className={`relative px-4 py-3 rounded-lg text-sm font-medium border transition-all duration-200 ${
                                isSelected
                                  ? "bg-primary/10 border-primary text-foreground"
                                  : "bg-secondary border-border text-muted-foreground hover:border-primary/30"
                              }`}
                            >
                              {tier.label}
                              {tierPricing.discountPercent > 0 && (
                                <span className="absolute -top-2 -right-2 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-discount text-success-foreground">
                                  -{tierPricing.discountPercent}%
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        {pricing.discountPercent > 0 ? (
                          <>
                            <span className="line-through text-old-price">
                              ${pricing.basePrice}
                            </span>
                            <span className="text-lg font-bold text-foreground">
                              ${pricing.finalPrice}
                            </span>
                            <span className="text-discount font-semibold">
                              Save ${pricing.basePrice - pricing.finalPrice}
                            </span>
                          </>
                        ) : (
                          <span className="text-lg font-bold text-foreground">
                            ${pricing.finalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <motion.button
                onClick={handleAddToCart}
                className="w-full py-4 rounded-xl bg-gradient-primary text-primary-foreground font-semibold text-lg shadow-glow hover:scale-[1.02] transition-transform"
                whileTap={{ scale: 0.98 }}
              >
                Add to Package
              </motion.button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="summary"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <SummaryBlock
                cart={cart}
                onRemove={handleRemoveFromCart}
                onAddMore={handleAddMore}
              />
              <ContactForm cart={cart} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ServiceBuilder;
