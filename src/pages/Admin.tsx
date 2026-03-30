import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ChevronDown,
  ChevronRight,
  Settings,
  Package,
  DollarSign,
  Layers,
} from "lucide-react";
import { useServices } from "@/hooks/useServices";
import type { Service, ServiceCategory, PriceTier } from "@/data/services";
import { toast } from "@/hooks/use-toast";
import ThemeToggle from "@/components/ThemeToggle";
import { getStoredLeads } from "@/lib/leads";

type Tab = "services" | "pricing" | "overview";

const Admin = () => {
  const { services, setServices, resetToDefaults } = useServices();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingCategory, setEditingCategory] = useState<{
    serviceId: string;
    category: ServiceCategory;
  } | null>(null);

  const handleSave = () => {
    toast({ title: "Saved!", description: "All changes saved to local storage." });
  };

  const handleReset = () => {
    resetToDefaults();
    setExpandedService(null);
    setExpandedCategory(null);
    toast({ title: "Reset!", description: "All data restored to defaults." });
  };

  // ── Service CRUD ──

  const addService = () => {
    const id = `service-${Date.now()}`;
    const newService: Service = {
      id,
      name: "New Service",
      description: "Description",
      icon: "📦",
      categories: [],
    };
    setServices([...services, newService]);
    setExpandedService(id);
  };

  const updateService = (id: string, updates: Partial<Service>) => {
    setServices(services.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const deleteService = (id: string) => {
    setServices(services.filter((s) => s.id !== id));
    if (expandedService === id) setExpandedService(null);
  };

  // ── Category CRUD ──

  const addCategory = (serviceId: string) => {
    const catId = `cat-${Date.now()}`;
    const newCat: ServiceCategory = {
      id: catId,
      name: "New Category",
      description: "Description",
      icon: "📁",
      parameters: [],
      addons: [],
    };
    setServices(
      services.map((s) =>
        s.id === serviceId ? { ...s, categories: [...s.categories, newCat] } : s
      )
    );
    setExpandedCategory(catId);
  };

  const updateCategory = (
    serviceId: string,
    catId: string,
    updates: Partial<ServiceCategory>
  ) => {
    setServices(
      services.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              categories: s.categories.map((c) =>
                c.id === catId ? { ...c, ...updates } : c
              ),
            }
          : s
      )
    );
  };

  const deleteCategory = (serviceId: string, catId: string) => {
    setServices(
      services.map((s) =>
        s.id === serviceId
          ? { ...s, categories: s.categories.filter((c) => c.id !== catId) }
          : s
      )
    );
  };

  // ── Parameter + Tier CRUD ──

  const addParameter = (serviceId: string, catId: string) => {
    const paramId = `param-${Date.now()}`;
    setServices(
      services.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              categories: s.categories.map((c) =>
                c.id === catId
                  ? {
                      ...c,
                      parameters: [
                        ...c.parameters,
                        {
                          id: paramId,
                          name: "New Parameter",
                          type: "quantity" as const,
                          tiers: [{ quantity: 1, label: "1 unit", pricePerUnit: 100 }],
                        },
                      ],
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  const deleteParameter = (serviceId: string, catId: string, paramId: string) => {
    setServices(
      services.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              categories: s.categories.map((c) =>
                c.id === catId
                  ? {
                      ...c,
                      parameters: c.parameters.filter((p) => p.id !== paramId),
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  const updateTier = (
    serviceId: string,
    catId: string,
    paramId: string,
    tierIndex: number,
    updates: Partial<PriceTier>
  ) => {
    setServices(
      services.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              categories: s.categories.map((c) =>
                c.id === catId
                  ? {
                      ...c,
                      parameters: c.parameters.map((p) =>
                        p.id === paramId
                          ? {
                              ...p,
                              tiers: p.tiers?.map((t, i) =>
                                i === tierIndex ? { ...t, ...updates } : t
                              ),
                            }
                          : p
                      ),
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  const addTier = (serviceId: string, catId: string, paramId: string) => {
    setServices(
      services.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              categories: s.categories.map((c) =>
                c.id === catId
                  ? {
                      ...c,
                      parameters: c.parameters.map((p) =>
                        p.id === paramId
                          ? {
                              ...p,
                              tiers: [
                                ...(p.tiers || []),
                                { quantity: 1, label: "New tier", pricePerUnit: 50 },
                              ],
                            }
                          : p
                      ),
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  const deleteTier = (
    serviceId: string,
    catId: string,
    paramId: string,
    tierIndex: number
  ) => {
    setServices(
      services.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              categories: s.categories.map((c) =>
                c.id === catId
                  ? {
                      ...c,
                      parameters: c.parameters.map((p) =>
                        p.id === paramId
                          ? {
                              ...p,
                              tiers: p.tiers?.filter((_, i) => i !== tierIndex),
                            }
                          : p
                      ),
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  const updateParameterName = (
    serviceId: string,
    catId: string,
    paramId: string,
    name: string
  ) => {
    setServices(
      services.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              categories: s.categories.map((c) =>
                c.id === catId
                  ? {
                      ...c,
                      parameters: c.parameters.map((p) =>
                        p.id === paramId ? { ...p, name } : p
                      ),
                    }
                  : c
              ),
            }
          : s
      )
    );
  };

  // ── Stats ──
  const totalServices = services.length;
  const totalCategories = services.reduce((s, sv) => s + sv.categories.length, 0);
  const totalTiers = services.reduce(
    (s, sv) =>
      s +
      sv.categories.reduce(
        (cs, c) =>
          cs + c.parameters.reduce((ps, p) => ps + (p.tiers?.length || 0), 0),
        0
      ),
    0
  );
  const totalLeads = getStoredLeads().length;

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <Layers className="w-4 h-4" /> },
    { id: "services", label: "Services", icon: <Package className="w-4 h-4" /> },
    { id: "pricing", label: "Pricing", icon: <DollarSign className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container max-w-6xl mx-auto flex items-center justify-between py-4 px-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Site
            </Link>
            <div className="h-5 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-bold font-heading">Admin Panel</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden md:inline-flex" />
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm border border-border text-muted-foreground hover:text-foreground hover:border-destructive/50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm bg-gradient-primary text-primary-foreground font-medium shadow-glow"
            >
              <Save className="w-4 h-4" /> Save
            </button>
          </div>
        </div>
      </header>

      <div className="container max-w-6xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 p-1 rounded-xl bg-secondary w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* ── Overview Tab ── */}
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: "Services", value: totalServices, icon: "📦" },
                  { label: "Categories", value: totalCategories, icon: "📁" },
                  { label: "Price Tiers", value: totalTiers, icon: "💰" },
                  { label: "Stored Leads", value: totalLeads, icon: "📬" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-xl bg-card border border-border shadow-card"
                  >
                    <span className="text-2xl mb-2 block">{stat.icon}</span>
                    <p className="text-3xl font-bold font-heading">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-xl bg-card border border-border shadow-card">
                <h3 className="text-lg font-semibold font-heading mb-4">Quick Links</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    to="/"
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  >
                    <span className="text-xl">🌐</span>
                    <div>
                      <p className="font-medium text-sm">View Website</p>
                      <p className="text-xs text-muted-foreground">See the live landing page</p>
                    </div>
                  </Link>
                  <button
                    onClick={() => setActiveTab("services")}
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-left"
                  >
                    <span className="text-xl">📦</span>
                    <div>
                      <p className="font-medium text-sm">Manage Services</p>
                      <p className="text-xs text-muted-foreground">Add, edit, or remove services</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab("pricing")}
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-left"
                  >
                    <span className="text-xl">💰</span>
                    <div>
                      <p className="font-medium text-sm">Configure Pricing</p>
                      <p className="text-xs text-muted-foreground">Edit prices and discount tiers</p>
                    </div>
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-left"
                  >
                    <span className="text-xl">🔄</span>
                    <div>
                      <p className="font-medium text-sm">Reset to Defaults</p>
                      <p className="text-xs text-muted-foreground">Restore original configuration</p>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Services Tab ── */}
          {activeTab === "services" && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {services.map((service) => (
                <div
                  key={service.id}
                  className="rounded-xl bg-card border border-border shadow-card overflow-hidden"
                >
                  {/* Service header */}
                  <div className="flex items-center justify-between p-4">
                    <button
                      onClick={() =>
                        setExpandedService(
                          expandedService === service.id ? null : service.id
                        )
                      }
                      className="flex items-center gap-3 flex-1 text-left"
                    >
                      {expandedService === service.id ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                      <span className="text-xl">{service.icon}</span>
                      <div>
                        <p className="font-semibold font-heading">{service.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {service.categories.length} categories
                        </p>
                      </div>
                    </button>
                    <button
                      onClick={() => deleteService(service.id)}
                      className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Expanded service editor */}
                  <AnimatePresence>
                    {expandedService === service.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 space-y-4 border-t border-border pt-4">
                          {/* Edit fields */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-muted-foreground mb-1">
                                Icon (emoji)
                              </label>
                              <input
                                value={service.icon}
                                onChange={(e) =>
                                  updateService(service.id, { icon: e.target.value })
                                }
                                className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-muted-foreground mb-1">
                                Name
                              </label>
                              <input
                                value={service.name}
                                onChange={(e) =>
                                  updateService(service.id, { name: e.target.value })
                                }
                                className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-muted-foreground mb-1">
                                Description
                              </label>
                              <input
                                value={service.description}
                                onChange={(e) =>
                                  updateService(service.id, {
                                    description: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                              />
                            </div>
                          </div>

                          {/* Categories */}
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-semibold text-muted-foreground">
                                Categories
                              </h4>
                              <button
                                onClick={() => addCategory(service.id)}
                                className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
                              >
                                <Plus className="w-3 h-3" /> Add Category
                              </button>
                            </div>

                            {service.categories.map((cat) => (
                              <div
                                key={cat.id}
                                className="rounded-lg bg-secondary/50 border border-border overflow-hidden"
                              >
                                <div className="flex items-center justify-between p-3">
                                  <button
                                    onClick={() =>
                                      setExpandedCategory(
                                        expandedCategory === cat.id ? null : cat.id
                                      )
                                    }
                                    className="flex items-center gap-2 flex-1 text-left text-sm"
                                  >
                                    {expandedCategory === cat.id ? (
                                      <ChevronDown className="w-3 h-3 text-muted-foreground" />
                                    ) : (
                                      <ChevronRight className="w-3 h-3 text-muted-foreground" />
                                    )}
                                    <span>{cat.icon}</span>
                                    <span className="font-medium">{cat.name}</span>
                                    <span className="text-xs text-muted-foreground">
                                      ({cat.parameters.length} params)
                                    </span>
                                  </button>
                                  <button
                                    onClick={() => deleteCategory(service.id, cat.id)}
                                    className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>

                                <AnimatePresence>
                                  {expandedCategory === cat.id && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="px-3 pb-3 space-y-3 border-t border-border pt-3">
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                          <div>
                                            <label className="block text-xs text-muted-foreground mb-1">
                                              Icon
                                            </label>
                                            <input
                                              value={cat.icon}
                                              onChange={(e) =>
                                                updateCategory(service.id, cat.id, {
                                                  icon: e.target.value,
                                                })
                                              }
                                              className="w-full px-2 py-1.5 rounded bg-background border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-xs text-muted-foreground mb-1">
                                              Name
                                            </label>
                                            <input
                                              value={cat.name}
                                              onChange={(e) =>
                                                updateCategory(service.id, cat.id, {
                                                  name: e.target.value,
                                                })
                                              }
                                              className="w-full px-2 py-1.5 rounded bg-background border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
                                            />
                                          </div>
                                          <div>
                                            <label className="block text-xs text-muted-foreground mb-1">
                                              Description
                                            </label>
                                            <input
                                              value={cat.description}
                                              onChange={(e) =>
                                                updateCategory(service.id, cat.id, {
                                                  description: e.target.value,
                                                })
                                              }
                                              className="w-full px-2 py-1.5 rounded bg-background border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
                                            />
                                          </div>
                                        </div>

                                        {/* Parameters */}
                                        {cat.parameters.map((param) => (
                                          <div
                                            key={param.id}
                                            className="p-3 rounded-lg bg-background border border-border"
                                          >
                                            <div className="flex items-center justify-between mb-2">
                                              <input
                                                value={param.name}
                                                onChange={(e) =>
                                                  updateParameterName(
                                                    service.id,
                                                    cat.id,
                                                    param.id,
                                                    e.target.value
                                                  )
                                                }
                                                className="font-medium text-sm bg-transparent border-b border-transparent hover:border-border focus:border-primary focus:outline-none text-foreground"
                                              />
                                              <button
                                                onClick={() =>
                                                  deleteParameter(
                                                    service.id,
                                                    cat.id,
                                                    param.id
                                                  )
                                                }
                                                className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                                              >
                                                <Trash2 className="w-3 h-3" />
                                              </button>
                                            </div>

                                            {/* Tiers table */}
                                            <div className="overflow-x-auto">
                                              <table className="w-full text-xs">
                                                <thead>
                                                  <tr className="text-muted-foreground">
                                                    <th className="text-left py-1 pr-2">
                                                      Qty
                                                    </th>
                                                    <th className="text-left py-1 pr-2">
                                                      Label
                                                    </th>
                                                    <th className="text-left py-1 pr-2">
                                                      $/unit
                                                    </th>
                                                    <th className="text-left py-1">
                                                      Discount
                                                    </th>
                                                    <th className="w-8"></th>
                                                  </tr>
                                                </thead>
                                                <tbody>
                                                  {param.tiers?.map((tier, ti) => {
                                                    const basePrice =
                                                      param.tiers?.[0]?.pricePerUnit || 0;
                                                    const discount =
                                                      basePrice > 0
                                                        ? Math.round(
                                                            ((basePrice - tier.pricePerUnit) /
                                                              basePrice) *
                                                              100
                                                          )
                                                        : 0;
                                                    return (
                                                      <tr
                                                        key={ti}
                                                        className="border-t border-border/50"
                                                      >
                                                        <td className="py-1 pr-2">
                                                          <input
                                                            type="number"
                                                            value={tier.quantity}
                                                            onChange={(e) =>
                                                              updateTier(
                                                                service.id,
                                                                cat.id,
                                                                param.id,
                                                                ti,
                                                                {
                                                                  quantity: Number(
                                                                    e.target.value
                                                                  ),
                                                                }
                                                              )
                                                            }
                                                            className="w-14 px-1 py-0.5 rounded bg-secondary border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
                                                          />
                                                        </td>
                                                        <td className="py-1 pr-2">
                                                          <input
                                                            value={tier.label}
                                                            onChange={(e) =>
                                                              updateTier(
                                                                service.id,
                                                                cat.id,
                                                                param.id,
                                                                ti,
                                                                { label: e.target.value }
                                                              )
                                                            }
                                                            className="w-24 px-1 py-0.5 rounded bg-secondary border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
                                                          />
                                                        </td>
                                                        <td className="py-1 pr-2">
                                                          <input
                                                            type="number"
                                                            value={tier.pricePerUnit}
                                                            onChange={(e) =>
                                                              updateTier(
                                                                service.id,
                                                                cat.id,
                                                                param.id,
                                                                ti,
                                                                {
                                                                  pricePerUnit: Number(
                                                                    e.target.value
                                                                  ),
                                                                }
                                                              )
                                                            }
                                                            className="w-16 px-1 py-0.5 rounded bg-secondary border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
                                                          />
                                                        </td>
                                                        <td className="py-1">
                                                          {discount > 0 ? (
                                                            <span className="text-discount font-semibold">
                                                              -{discount}%
                                                            </span>
                                                          ) : (
                                                            <span className="text-muted-foreground">
                                                              —
                                                            </span>
                                                          )}
                                                        </td>
                                                        <td className="py-1">
                                                          {(param.tiers?.length || 0) > 1 && (
                                                            <button
                                                              onClick={() =>
                                                                deleteTier(
                                                                  service.id,
                                                                  cat.id,
                                                                  param.id,
                                                                  ti
                                                                )
                                                              }
                                                              className="p-0.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                                                            >
                                                              <Trash2 className="w-3 h-3" />
                                                            </button>
                                                          )}
                                                        </td>
                                                      </tr>
                                                    );
                                                  })}
                                                </tbody>
                                              </table>
                                            </div>

                                            <button
                                              onClick={() =>
                                                addTier(service.id, cat.id, param.id)
                                              }
                                              className="mt-2 flex items-center gap-1 text-[10px] text-primary hover:text-primary/80"
                                            >
                                              <Plus className="w-2.5 h-2.5" /> Add Tier
                                            </button>
                                          </div>
                                        ))}

                                        <button
                                          onClick={() =>
                                            addParameter(service.id, cat.id)
                                          }
                                          className="flex items-center gap-1 text-xs text-primary hover:text-primary/80"
                                        >
                                          <Plus className="w-3 h-3" /> Add Parameter
                                        </button>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <button
                onClick={addService}
                className="w-full py-4 rounded-xl border border-dashed border-border text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add New Service
              </button>
            </motion.div>
          )}

          {/* ── Pricing Tab ── */}
          {activeTab === "pricing" && (
            <motion.div
              key="pricing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-xl bg-card border border-border shadow-card">
                <h3 className="text-lg font-semibold font-heading mb-2">
                  Pricing Overview
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  All pricing tiers across services. Discounts are calculated
                  automatically based on the base tier (first tier) price.
                </p>

                {services.map((service) => (
                  <div key={service.id} className="mb-8 last:mb-0">
                    <h4 className="text-md font-semibold font-heading mb-3 flex items-center gap-2">
                      <span>{service.icon}</span>
                      {service.name}
                    </h4>
                    {service.categories.map((cat) => (
                      <div key={cat.id} className="ml-4 mb-4">
                        <p className="text-sm font-medium text-muted-foreground mb-2">
                          {cat.icon} {cat.name}
                        </p>
                        {cat.parameters.map((param) => (
                          <div
                            key={param.id}
                            className="ml-4 mb-3 p-3 rounded-lg bg-secondary/50 border border-border"
                          >
                            <p className="text-xs font-medium text-muted-foreground mb-2">
                              {param.name}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {param.tiers?.map((tier, ti) => {
                                const basePrice =
                                  param.tiers?.[0]?.pricePerUnit || 0;
                                const discount =
                                  basePrice > 0
                                    ? Math.round(
                                        ((basePrice - tier.pricePerUnit) /
                                          basePrice) *
                                          100
                                      )
                                    : 0;
                                return (
                                  <div
                                    key={ti}
                                    className="flex flex-col items-center p-2 rounded-lg bg-background border border-border min-w-[80px]"
                                  >
                                    <span className="text-xs text-muted-foreground">
                                      {tier.label}
                                    </span>
                                    <span className="font-bold text-sm">
                                      ${tier.pricePerUnit}
                                    </span>
                                    {discount > 0 && (
                                      <span className="text-[10px] text-discount font-semibold">
                                        -{discount}%
                                      </span>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Admin;
