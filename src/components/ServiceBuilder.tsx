import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CheckCheck, Plus, Sparkles } from "lucide-react";
import {
  buildSelectedService,
  calculateCartTotals,
  calculatePrice,
  formatCurrency,
  siteContent,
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
  const [tierSelections, setTierSelections] = useState<Record<string, number>>({});
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [cart, setCart] = useState<SelectedService[]>([]);

  const liveItem = useMemo(() => {
    if (!selectedService || !selectedCategory) {
      return null;
    }

    return buildSelectedService({
      service: selectedService,
      category: selectedCategory,
      tierSelections,
      selectedAddonIds,
    });
  }, [selectedAddonIds, selectedCategory, selectedService, tierSelections]);

  const cartTotals = calculateCartTotals(cart);
  const isSummaryStep = step === 3;
  const showPackageRail = step < 2;

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setSelectedCategory(null);
    setTierSelections({});
    setSelectedAddonIds([]);
    setStep(1);
  };

  const handleCategorySelect = (category: ServiceCategory) => {
    const defaults = category.parameters.reduce<Record<string, number>>((accumulator, parameter) => {
      accumulator[parameter.id] = 0;
      return accumulator;
    }, {});

    setSelectedCategory(category);
    setTierSelections(defaults);
    setSelectedAddonIds([]);
    setStep(2);
  };

  const handleAddToCart = () => {
    if (!liveItem) {
      return;
    }

    setCart((currentCart) => [...currentCart, liveItem]);
    setStep(3);
  };

  const handleAddMore = () => {
    setSelectedService(null);
    setSelectedCategory(null);
    setTierSelections({});
    setSelectedAddonIds([]);
    setStep(0);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((currentCart) => currentCart.filter((_, currentIndex) => currentIndex !== index));
  };

  const handleBack = () => {
    if (step === 2) {
      setSelectedCategory(null);
      setSelectedAddonIds([]);
      setStep(1);
      return;
    }

    if (step === 1) {
      setSelectedService(null);
      setStep(0);
    }
  };

  const slideVariants = {
    enter: { opacity: 0, y: 22 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -18 },
  };

  return (
    <section id="builder" className="px-4 py-14 md:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-primary">
            {siteContent.builderEyebrow}
          </p>
          <h2 className="mb-4 text-3xl font-bold leading-tight md:text-5xl">
            {siteContent.builderTitle}
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            {siteContent.builderDescription}
          </p>
        </div>

        <div className={`mb-10 grid gap-4 ${isSummaryStep || !showPackageRail ? "grid-cols-1" : "lg:grid-cols-[1.2fr_0.8fr]"}`}>
          <div className="glass-panel p-5 md:p-6">
            <StepIndicator steps={STEPS} currentStep={step} />

            {step > 0 && step < 3 && (
              <button
                onClick={handleBack}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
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
                  transition={{ duration: 0.28 }}
                  className="grid gap-4 md:grid-cols-2"
                >
                  {services.map((service) => (
                    <motion.button
                      key={service.id}
                      onClick={() => handleServiceSelect(service)}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.99 }}
                      className="soft-panel group p-6 text-left transition-colors hover:border-primary/35 hover:bg-card"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-3xl">{service.icon}</span>
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          {service.categories.length} packages
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold">{service.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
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
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <div className="soft-panel px-5 py-4">
                    <p className="text-sm font-medium text-muted-foreground">Selected service</p>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="text-3xl">{selectedService.icon}</span>
                      <div>
                        <h3 className="text-xl font-semibold">{selectedService.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {selectedService.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {selectedService.categories.map((category) => (
                      <motion.button
                        key={category.id}
                        onClick={() => handleCategorySelect(category)}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.99 }}
                        className="soft-panel p-6 text-left transition-colors hover:border-primary/35 hover:bg-card"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <span className="text-3xl">{category.icon}</span>
                          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
                            {(category.addons ?? []).length} addons
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold">{category.name}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {category.description}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && selectedService && selectedCategory && liveItem && (
                <motion.div
                  key="configure"
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <div className="soft-panel px-5 py-5">
                    <div className="mb-8 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                      <div className="max-w-3xl">
                        <div className="flex items-start gap-3">
                          <span className="mt-1 text-3xl">{selectedCategory.icon}</span>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">
                              {selectedService.name}
                            </p>
                            <h3 className="text-3xl font-semibold">{selectedCategory.name}</h3>
                            <p className="mt-2 text-sm leading-7 text-muted-foreground">
                              {selectedCategory.description}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 rounded-[1rem] border border-border/70 bg-secondary/35 px-4 py-4 text-sm leading-7 text-muted-foreground">
                          Choose one option in each section below. Those choices build the package total.
                          Extras are optional and are added only once at the end.
                        </div>
                      </div>

                      <div className="rounded-[1.2rem] border border-primary/20 bg-primary/10 px-5 py-5 xl:min-w-[320px]">
                        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                          Current package total
                        </p>
                        {liveItem.totals.savings > 0 && (
                          <p className="mt-3 text-base line-through text-old-price">
                            {formatCurrency(liveItem.totals.basePrice)}
                          </p>
                        )}
                        <p className="mt-1 text-5xl font-bold text-gradient">
                          {formatCurrency(liveItem.totals.finalPrice)}
                        </p>
                        {liveItem.totals.savings > 0 && (
                          <p className="mt-2 text-sm font-semibold text-discount">
                            You save {formatCurrency(liveItem.totals.savings)}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-6">
                      {selectedCategory.parameters.map((parameter) => {
                        const currentIndex = tierSelections[parameter.id] ?? 0;
                        const pricing = calculatePrice(parameter.tiers ?? [], currentIndex);

                        return (
                          <div
                            key={parameter.id}
                            className="rounded-[1.1rem] border border-border/70 bg-secondary/50 p-5"
                          >
                            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div>
                                <label className="text-lg font-semibold">{parameter.name}</label>
                                <p className="mt-1 text-sm text-muted-foreground">
                                  Pick one option. This line updates the total immediately.
                                </p>
                              </div>
                              {pricing.discountPercent > 0 && (
                                <span className="rounded-full bg-discount/15 px-3 py-1 text-xs font-bold text-discount">
                                  Save {pricing.discountPercent}%
                                </span>
                              )}
                            </div>

                            <div className="mb-5 flex flex-wrap gap-3">
                              {(parameter.tiers ?? []).map((tier, tierIndex) => {
                                const tierPricing = calculatePrice(parameter.tiers ?? [], tierIndex);
                                const isSelected = currentIndex === tierIndex;

                                return (
                                  <button
                                    key={tier.label}
                                    type="button"
                                    onClick={() =>
                                      setTierSelections((currentSelections) => ({
                                        ...currentSelections,
                                        [parameter.id]: tierIndex,
                                      }))
                                    }
                                    className={`min-w-[148px] flex-1 rounded-[1rem] border px-4 py-4 text-left transition-all sm:flex-none ${
                                      isSelected
                                        ? "border-primary/45 bg-primary/10 shadow-soft"
                                        : "border-border/80 bg-card/70 hover:border-primary/25"
                                    }`}
                                  >
                                    <div className="flex items-start justify-between gap-3">
                                      <p className="text-sm font-semibold">{tier.label}</p>
                                      {tierPricing.discountPercent > 0 && (
                                        <span className="rounded-full bg-discount px-2 py-1 text-[10px] font-bold text-success-foreground">
                                          -{tierPricing.discountPercent}%
                                        </span>
                                      )}
                                    </div>
                                    <p className="mt-3 text-lg font-bold">
                                      {formatCurrency(tierPricing.finalPrice)}
                                    </p>
                                  </button>
                                );
                              })}
                            </div>

                            <div className="flex flex-wrap items-center gap-3 text-sm">
                              <span className="text-muted-foreground">Selected subtotal:</span>
                              {pricing.discountPercent > 0 && (
                                <span className="line-through text-old-price">
                                  {formatCurrency(pricing.basePrice)}
                                </span>
                              )}
                              <span className="text-xl font-bold text-foreground">
                                {formatCurrency(pricing.finalPrice)}
                              </span>
                              {pricing.discountPercent > 0 && (
                                <span className="font-semibold text-discount">
                                  Save {formatCurrency(pricing.basePrice - pricing.finalPrice)}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {(selectedCategory.addons ?? []).length > 0 && (
                    <div className="soft-panel px-5 py-5">
                      <div className="mb-4 flex items-center gap-3">
                        <Sparkles className="h-5 w-5 text-primary" />
                        <div>
                          <h4 className="text-lg font-semibold">Optional extras</h4>
                          <p className="text-sm text-muted-foreground">
                            These are added on top only if you turn them on.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {(selectedCategory.addons ?? []).map((addon) => {
                          const isSelected = selectedAddonIds.includes(addon.id);

                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() =>
                                setSelectedAddonIds((currentIds) =>
                                  currentIds.includes(addon.id)
                                    ? currentIds.filter((id) => id !== addon.id)
                                    : [...currentIds, addon.id]
                                )
                              }
                              className={`flex w-full items-start justify-between gap-4 rounded-[1rem] border px-4 py-4 text-left transition-all ${
                                isSelected
                                  ? "border-primary/45 bg-primary/10"
                                  : "border-border/70 bg-card/70 hover:border-primary/25"
                              }`}
                            >
                              <div className="flex gap-3">
                                <span
                                  className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full border ${
                                    isSelected
                                      ? "border-primary bg-primary text-primary-foreground"
                                      : "border-border text-transparent"
                                  }`}
                                >
                                  <CheckCheck className="h-3.5 w-3.5" />
                                </span>
                                <div>
                                  <p className="font-semibold">{addon.name}</p>
                                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                    {addon.description}
                                  </p>
                                </div>
                              </div>

                              <span className="whitespace-nowrap text-sm font-semibold text-foreground">
                                +{formatCurrency(addon.price)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="glass-panel px-6 py-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                      <div className="max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                          Final package
                        </p>
                        <div className="mt-3 flex flex-wrap items-end gap-4">
                          {liveItem.totals.savings > 0 && (
                            <span className="text-lg line-through text-old-price">
                              {formatCurrency(liveItem.totals.basePrice)}
                            </span>
                          )}
                          <span className="text-5xl font-bold text-gradient">
                            {formatCurrency(liveItem.totals.finalPrice)}
                          </span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                          {liveItem.parameterSelections.map((parameter) => (
                            <span key={parameter.parameterId}>
                              {parameter.parameterName}: {parameter.label}
                            </span>
                          ))}
                          {liveItem.selectedAddons.map((addon) => (
                            <span key={addon.id}>Extra: {addon.name}</span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        {liveItem.totals.savings > 0 && (
                          <div className="rounded-[1rem] border border-discount/30 bg-discount/15 px-4 py-3">
                            <p className="text-xs uppercase tracking-[0.16em] text-discount">
                              Total savings
                            </p>
                            <p className="mt-1 text-2xl font-bold text-discount">
                              {formatCurrency(liveItem.totals.savings)}
                            </p>
                          </div>
                        )}
                        <motion.button
                          type="button"
                          onClick={handleAddToCart}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center gap-2 rounded-[1.15rem] bg-gradient-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-glow"
                        >
                          <Plus className="h-5 w-5" />
                          Add to package
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="summary"
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <div className="rounded-[1.55rem] border border-primary/20 bg-primary/10 px-6 py-6">
                    <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
                      <div className="max-w-3xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                          Quote ready
                        </p>
                        <h3 className="mt-3 text-4xl font-bold leading-tight">
                          This is the section that should feel premium, clean, and easy to trust
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                          Your client sees the whole package, the actual savings, and a clean form
                          in one place without tiny nested cards fighting for space.
                        </p>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-[1rem] border border-border/60 bg-card/70 px-4 py-3">
                          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                            Services
                          </p>
                          <p className="mt-2 text-2xl font-bold">{cart.length}</p>
                        </div>
                        <div className="rounded-[1rem] border border-border/60 bg-card/70 px-4 py-3">
                          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                            Total
                          </p>
                          <p className="mt-2 text-2xl font-bold text-gradient">
                            {formatCurrency(cartTotals.finalPrice)}
                          </p>
                        </div>
                        <div className="rounded-[1rem] border border-border/60 bg-card/70 px-4 py-3">
                          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                            Savings
                          </p>
                          <p className="mt-2 text-2xl font-bold text-discount">
                            {formatCurrency(cartTotals.savings)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <SummaryBlock
                    cart={cart}
                    totals={cartTotals}
                    onRemove={handleRemoveFromCart}
                    onAddMore={handleAddMore}
                  />
                  <div id="summary">
                    <ContactForm cart={cart} totals={cartTotals} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {showPackageRail && !isSummaryStep && (
          <aside className="glass-panel h-fit p-5 md:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
              Current package
            </p>
            <h3 className="mt-3 text-2xl font-semibold">
              {cart.length > 0 ? `${cart.length} service${cart.length > 1 ? "s" : ""} selected` : "Nothing added yet"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Combine multiple services and keep the discount logic transparent from the first click to the final request.
            </p>

            <div className="mt-6 space-y-3">
              {cart.length === 0 ? (
                <div className="rounded-[1.15rem] border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
                  Select a service to start assembling your package.
                </div>
              ) : (
                cart.map((item, index) => (
                  <div
                    key={`${item.categoryId}-${index}`}
                    className="rounded-[1.05rem] border border-border/70 bg-secondary/45 px-4 py-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">
                          {item.icon} {item.categoryName}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">{item.serviceName}</p>
                      </div>
                      <span className="text-sm font-semibold">
                        {formatCurrency(item.totals.finalPrice)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 rounded-[1.2rem] border border-primary/20 bg-primary/10 px-4 py-5">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Old total</span>
                <span className={cartTotals.savings > 0 ? "line-through text-old-price" : ""}>
                  {formatCurrency(cartTotals.basePrice)}
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Live total</p>
                  <p className="text-3xl font-bold text-gradient">
                    {formatCurrency(cartTotals.finalPrice)}
                  </p>
                </div>
                {cartTotals.savings > 0 && (
                  <span className="rounded-full bg-discount/15 px-3 py-2 text-sm font-bold text-discount">
                    {cartTotals.discountPercent}% off
                  </span>
                )}
              </div>
            </div>
          </aside>
          )}
        </div>
      </div>
    </section>
  );
};

export default ServiceBuilder;
