import serviceBuilderDatabase from "./service-builder-db.json";

export interface PriceTier {
  quantity: number;
  label: string;
  pricePerUnit: number;
}

export interface AddonOption {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface ServiceParameter {
  id: string;
  name: string;
  type: "quantity" | "duration" | "toggle";
  tiers?: PriceTier[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  parameters: ServiceParameter[];
  addons?: AddonOption[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  categories: ServiceCategory[];
}

export interface SiteHeroStat {
  value: string;
  label: string;
}

export interface SiteVisualCard {
  title: string;
  description: string;
  image: string;
}

export interface SiteContent {
  brandName: string;
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  heroStats: SiteHeroStat[];
  visualCards: SiteVisualCard[];
  builderEyebrow: string;
  builderTitle: string;
  builderDescription: string;
  contactTitle: string;
  contactDescription: string;
  contactTrustPoints: string[];
}

export interface ServiceBuilderDatabase {
  site: SiteContent;
  services: Service[];
}

export interface SelectedParameter {
  parameterId: string;
  parameterName: string;
  selectedTierIndex: number;
  quantity: number;
  label: string;
  basePrice: number;
  finalPrice: number;
  discountPercent: number;
}

export interface SelectedAddon {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface PricingTotals {
  basePrice: number;
  finalPrice: number;
  savings: number;
  discountPercent: number;
}

export interface SelectedService {
  serviceId: string;
  serviceName: string;
  serviceDescription: string;
  categoryId: string;
  categoryName: string;
  categoryDescription: string;
  icon: string;
  parameterSelections: SelectedParameter[];
  selectedAddons: SelectedAddon[];
  totals: PricingTotals;
}

export interface LeadSubmission {
  id: string;
  createdAt: string;
  customer: {
    name: string;
    phone: string;
    messenger: string;
    preferredContact: "phone" | "telegram" | "whatsapp";
  };
  services: SelectedService[];
  totals: PricingTotals;
}

export const defaultDatabase = serviceBuilderDatabase as ServiceBuilderDatabase;
export const siteContent = defaultDatabase.site;
export const services = cloneServices(defaultDatabase.services);

export function cloneServices(nextServices = defaultDatabase.services): Service[] {
  return JSON.parse(JSON.stringify(nextServices));
}

export function calculatePrice(tiers: PriceTier[], selectedTierIndex: number) {
  if (!tiers.length) {
    return {
      quantity: 0,
      label: "Not configured",
      basePrice: 0,
      finalPrice: 0,
      discountPercent: 0,
    };
  }

  const safeTierIndex = Math.min(Math.max(selectedTierIndex, 0), tiers.length - 1);
  const tier = tiers[safeTierIndex];
  const basePerUnit = tiers[0]?.pricePerUnit ?? 0;
  const totalBase = basePerUnit * tier.quantity;
  const totalFinal = tier.pricePerUnit * tier.quantity;
  const discountPercent =
    totalBase > 0 ? Math.round(((totalBase - totalFinal) / totalBase) * 100) : 0;

  return {
    quantity: tier.quantity,
    label: tier.label,
    basePrice: totalBase,
    finalPrice: totalFinal,
    discountPercent,
  };
}

export function calculateSelectedServiceTotals(item: Pick<SelectedService, "parameterSelections" | "selectedAddons">) {
  const basePrice =
    item.parameterSelections.reduce((sum, parameter) => sum + parameter.basePrice, 0) +
    item.selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
  const finalPrice =
    item.parameterSelections.reduce((sum, parameter) => sum + parameter.finalPrice, 0) +
    item.selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
  const savings = basePrice - finalPrice;
  const discountPercent = basePrice > 0 ? Math.round((savings / basePrice) * 100) : 0;

  return {
    basePrice,
    finalPrice,
    savings,
    discountPercent,
  };
}

export function calculateCartTotals(items: SelectedService[]): PricingTotals {
  const basePrice = items.reduce((sum, item) => sum + item.totals.basePrice, 0);
  const finalPrice = items.reduce((sum, item) => sum + item.totals.finalPrice, 0);
  const savings = basePrice - finalPrice;
  const discountPercent = basePrice > 0 ? Math.round((savings / basePrice) * 100) : 0;

  return {
    basePrice,
    finalPrice,
    savings,
    discountPercent,
  };
}

export function buildSelectedService(args: {
  service: Service;
  category: ServiceCategory;
  tierSelections: Record<string, number>;
  selectedAddonIds: string[];
}): SelectedService {
  const { service, category, tierSelections, selectedAddonIds } = args;

  const parameterSelections = category.parameters.map((parameter) => {
    const selectedTierIndex = tierSelections[parameter.id] ?? 0;
    const calculatedPrice = calculatePrice(parameter.tiers ?? [], selectedTierIndex);

    return {
      parameterId: parameter.id,
      parameterName: parameter.name,
      selectedTierIndex,
      ...calculatedPrice,
    };
  });

  const selectedAddons = (category.addons ?? []).filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );

  const totals = calculateSelectedServiceTotals({
    parameterSelections,
    selectedAddons,
  });

  return {
    serviceId: service.id,
    serviceName: service.name,
    serviceDescription: service.description,
    categoryId: category.id,
    categoryName: category.name,
    categoryDescription: category.description,
    icon: category.icon,
    parameterSelections,
    selectedAddons,
    totals,
  };
}

export function createLeadSubmission(args: {
  name: string;
  phone: string;
  messenger: string;
  preferredContact: "phone" | "telegram" | "whatsapp";
  services: SelectedService[];
}): LeadSubmission {
  return {
    id: `lead-${Date.now()}`,
    createdAt: new Date().toISOString(),
    customer: {
      name: args.name.trim(),
      phone: args.phone.trim(),
      messenger: args.messenger.trim(),
      preferredContact: args.preferredContact,
    },
    services: args.services,
    totals: calculateCartTotals(args.services),
  };
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
