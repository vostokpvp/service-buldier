import { describe, expect, it } from "vitest";
import {
  buildSelectedService,
  calculateCartTotals,
  calculatePrice,
  cloneServices,
} from "@/data/services";

describe("pricing helpers", () => {
  it("calculates base price, final price, and discount from tiers", () => {
    const result = calculatePrice(
      [
        { quantity: 1, label: "1 unit", pricePerUnit: 100 },
        { quantity: 5, label: "5 units", pricePerUnit: 80 },
      ],
      1
    );

    expect(result.basePrice).toBe(500);
    expect(result.finalPrice).toBe(400);
    expect(result.discountPercent).toBe(20);
  });

  it("builds a selected service snapshot with addons and cart totals", () => {
    const catalog = cloneServices();
    const service = catalog.find((item) => item.id === "mobile-content");
    const category = service?.categories.find((item) => item.id === "reels-batch");

    expect(service).toBeTruthy();
    expect(category).toBeTruthy();

    const selectedService = buildSelectedService({
      service: service!,
      category: category!,
      tierSelections: {
        videos: 2,
        months: 1,
      },
      selectedAddonIds: ["advanced-editing", "story-pack"],
    });

    expect(selectedService.parameterSelections).toHaveLength(2);
    expect(selectedService.selectedAddons).toHaveLength(2);
    expect(selectedService.totals.finalPrice).toBe(2290);
    expect(selectedService.totals.savings).toBe(840);

    const cartTotals = calculateCartTotals([selectedService]);

    expect(cartTotals.finalPrice).toBe(2290);
    expect(cartTotals.basePrice).toBe(3130);
    expect(cartTotals.discountPercent).toBe(27);
  });
});
