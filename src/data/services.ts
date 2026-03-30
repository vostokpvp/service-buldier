export interface PriceTier {
  quantity: number;
  label: string;
  pricePerUnit: number;
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export interface ServiceParameter {
  id: string;
  name: string;
  type: "quantity" | "duration" | "toggle";
  tiers?: PriceTier[];
  addons?: AddonOption[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  parameters: ServiceParameter[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  categories: ServiceCategory[];
}

export interface SelectedService {
  serviceId: string;
  categoryId: string;
  categoryName: string;
  parameterSelections: {
    parameterId: string;
    parameterName: string;
    selectedTierIndex: number;
    quantity: number;
    label: string;
    basePrice: number;
    finalPrice: number;
    discountPercent: number;
  }[];
  selectedAddons: {
    id: string;
    name: string;
    price: number;
  }[];
}

export const services: Service[] = [
  {
    id: "smm",
    name: "SMM",
    description: "Social media marketing & management",
    icon: "📱",
    categories: [
      {
        id: "mobile-content",
        name: "Mobile Content Creation",
        description: "Professional video content for social media",
        icon: "🎬",
        parameters: [
          {
            id: "videos",
            name: "Number of Videos",
            type: "quantity",
            tiers: [
              { quantity: 1, label: "1 video", pricePerUnit: 150 },
              { quantity: 5, label: "5 videos", pricePerUnit: 120 },
              { quantity: 10, label: "10 videos", pricePerUnit: 100 },
              { quantity: 20, label: "20 videos", pricePerUnit: 80 },
            ],
          },
          {
            id: "duration",
            name: "Duration",
            type: "duration",
            tiers: [
              { quantity: 1, label: "1 month", pricePerUnit: 0 },
              { quantity: 3, label: "3 months", pricePerUnit: 0 },
              { quantity: 6, label: "6 months", pricePerUnit: 0 },
            ],
          },
        ],
      },
      {
        id: "page-management",
        name: "Page Management",
        description: "Full social media account management",
        icon: "📊",
        parameters: [
          {
            id: "months",
            name: "Number of Months",
            type: "quantity",
            tiers: [
              { quantity: 1, label: "1 month", pricePerUnit: 400 },
              { quantity: 3, label: "3 months", pricePerUnit: 350 },
              { quantity: 6, label: "6 months", pricePerUnit: 300 },
            ],
          },
        ],
      },
      {
        id: "content-plan",
        name: "Content Plan",
        description: "Strategic content planning & calendar",
        icon: "📝",
        parameters: [
          {
            id: "months",
            name: "Number of Months",
            type: "quantity",
            tiers: [
              { quantity: 1, label: "1 month", pricePerUnit: 250 },
              { quantity: 3, label: "3 months", pricePerUnit: 200 },
              { quantity: 6, label: "6 months", pricePerUnit: 170 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "targeted-ads",
    name: "Targeted Ads",
    description: "Performance marketing & ad campaigns",
    icon: "🎯",
    categories: [
      {
        id: "campaign-setup",
        name: "Campaign Setup",
        description: "Full ad campaign creation & launch",
        icon: "🚀",
        parameters: [
          {
            id: "platforms",
            name: "Number of Platforms",
            type: "quantity",
            tiers: [
              { quantity: 1, label: "1 platform", pricePerUnit: 500 },
              { quantity: 2, label: "2 platforms", pricePerUnit: 400 },
              { quantity: 3, label: "3 platforms", pricePerUnit: 350 },
            ],
          },
          {
            id: "months",
            name: "Management Duration",
            type: "quantity",
            tiers: [
              { quantity: 1, label: "1 month", pricePerUnit: 300 },
              { quantity: 3, label: "3 months", pricePerUnit: 250 },
              { quantity: 6, label: "6 months", pricePerUnit: 200 },
            ],
          },
        ],
      },
      {
        id: "audit",
        name: "Ad Audit",
        description: "Review & optimize existing campaigns",
        icon: "🔍",
        parameters: [
          {
            id: "accounts",
            name: "Number of Accounts",
            type: "quantity",
            tiers: [
              { quantity: 1, label: "1 account", pricePerUnit: 300 },
              { quantity: 3, label: "3 accounts", pricePerUnit: 250 },
              { quantity: 5, label: "5 accounts", pricePerUnit: 200 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "design",
    name: "Design",
    description: "Visual design & branding services",
    icon: "🎨",
    categories: [
      {
        id: "brand-identity",
        name: "Brand Identity",
        description: "Logo, colors, typography & guidelines",
        icon: "✨",
        parameters: [
          {
            id: "package",
            name: "Package Level",
            type: "quantity",
            tiers: [
              { quantity: 1, label: "Basic", pricePerUnit: 800 },
              { quantity: 2, label: "Standard", pricePerUnit: 650 },
              { quantity: 3, label: "Premium", pricePerUnit: 550 },
            ],
          },
        ],
      },
      {
        id: "social-graphics",
        name: "Social Media Graphics",
        description: "Custom graphics for social platforms",
        icon: "🖼️",
        parameters: [
          {
            id: "designs",
            name: "Number of Designs",
            type: "quantity",
            tiers: [
              { quantity: 5, label: "5 designs", pricePerUnit: 50 },
              { quantity: 10, label: "10 designs", pricePerUnit: 40 },
              { quantity: 20, label: "20 designs", pricePerUnit: 30 },
              { quantity: 50, label: "50 designs", pricePerUnit: 20 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "content",
    name: "Content Writing",
    description: "Professional copywriting & content",
    icon: "✍️",
    categories: [
      {
        id: "blog-posts",
        name: "Blog Posts",
        description: "SEO-optimized articles & blog content",
        icon: "📰",
        parameters: [
          {
            id: "articles",
            name: "Number of Articles",
            type: "quantity",
            tiers: [
              { quantity: 1, label: "1 article", pricePerUnit: 200 },
              { quantity: 5, label: "5 articles", pricePerUnit: 160 },
              { quantity: 10, label: "10 articles", pricePerUnit: 130 },
            ],
          },
        ],
      },
      {
        id: "email-sequences",
        name: "Email Sequences",
        description: "Automated email marketing campaigns",
        icon: "📧",
        parameters: [
          {
            id: "emails",
            name: "Number of Emails",
            type: "quantity",
            tiers: [
              { quantity: 5, label: "5 emails", pricePerUnit: 80 },
              { quantity: 10, label: "10 emails", pricePerUnit: 65 },
              { quantity: 20, label: "20 emails", pricePerUnit: 50 },
            ],
          },
        ],
      },
    ],
  },
];

export function calculatePrice(tiers: PriceTier[], selectedTierIndex: number) {
  const tier = tiers[selectedTierIndex];
  const basePerUnit = tiers[0].pricePerUnit;
  const totalBase = basePerUnit * tier.quantity;
  const totalFinal = tier.pricePerUnit * tier.quantity;
  const discountPercent = totalBase > 0 ? Math.round(((totalBase - totalFinal) / totalBase) * 100) : 0;

  return {
    quantity: tier.quantity,
    label: tier.label,
    basePrice: totalBase,
    finalPrice: totalFinal,
    discountPercent,
  };
}
