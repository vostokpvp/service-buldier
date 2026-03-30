import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Check, Send, ShieldCheck } from "lucide-react";
import {
  createLeadSubmission,
  formatCurrency,
  siteContent,
  type PricingTotals,
  type SelectedService,
} from "@/data/services";
import { storeLeadSubmission } from "@/lib/leads";
import { toast } from "@/hooks/use-toast";

interface ContactFormProps {
  cart: SelectedService[];
  totals: PricingTotals;
}

type PreferredContact = "phone" | "telegram" | "whatsapp";

const contactMethods: {
  id: PreferredContact;
  label: string;
  helper: string;
}[] = [
  { id: "phone", label: "Phone", helper: "Fast call back" },
  { id: "telegram", label: "Telegram", helper: "Chat handoff" },
  { id: "whatsapp", label: "WhatsApp", helper: "Mobile follow-up" },
];

const ContactForm = ({ cart, totals }: ContactFormProps) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    messenger: "",
    preferredContact: "phone" as PreferredContact,
  });
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const payloadPreview = useMemo(
    () =>
      cart.map((item) => ({
        service: item.serviceName,
        package: item.categoryName,
        total: item.totals.finalPrice,
      })),
    [cart]
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || cart.length === 0) {
      return;
    }

    const submission = createLeadSubmission({
      name: form.name,
      phone: form.phone,
      messenger: form.messenger,
      preferredContact: form.preferredContact,
      services: cart,
    });

    storeLeadSubmission(submission);
    setSubmittedLeadId(submission.id);
    toast({
      title: "Request stored locally",
      description: "The lead payload with selected services and totals is now saved.",
    });
  };

  if (submittedLeadId) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel h-full p-8 text-center"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-discount/15 text-discount">
          <Check className="h-8 w-8" />
        </div>
        <h3 className="mt-5 text-2xl font-bold">{siteContent.contactTitle}</h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Your request was saved with the package snapshot, final total, and contact details.
        </p>
        <div className="mt-6 rounded-[1.25rem] border border-border/70 bg-secondary/45 px-5 py-4 text-left">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">Lead id</p>
          <p className="mt-2 text-lg font-semibold">{submittedLeadId}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-primary">Final total</p>
          <p className="mt-2 text-3xl font-bold text-gradient">
            {formatCurrency(totals.finalPrice)}
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel overflow-hidden"
    >
      <div className="border-b border-border/70 px-6 py-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
          Conversion-ready form
        </p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-3xl font-bold leading-tight">{siteContent.contactTitle}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {siteContent.contactDescription}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {siteContent.contactTrustPoints.map((point) => (
              <div
                key={point}
                className="rounded-[1rem] border border-border/70 bg-secondary/35 px-4 py-4"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                  <p className="text-sm leading-6 text-muted-foreground">{point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 px-6 py-6 2xl:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 xl:grid-cols-2">
            <div className="xl:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-muted-foreground">
                Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(event) =>
                  setForm((currentForm) => ({ ...currentForm, name: event.target.value }))
                }
                className="w-full rounded-[1rem] border border-border/70 bg-secondary/40 px-4 py-4 text-foreground outline-none transition-all placeholder:text-muted-foreground/80 focus:border-primary/45 focus:ring-2 focus:ring-primary/15"
                placeholder="John Smith"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-muted-foreground">
                Phone number
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(event) =>
                  setForm((currentForm) => ({ ...currentForm, phone: event.target.value }))
                }
                className="w-full rounded-[1rem] border border-border/70 bg-secondary/40 px-4 py-4 text-foreground outline-none transition-all placeholder:text-muted-foreground/80 focus:border-primary/45 focus:ring-2 focus:ring-primary/15"
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-muted-foreground">
                Telegram / WhatsApp
              </label>
              <input
                type="text"
                value={form.messenger}
                onChange={(event) =>
                  setForm((currentForm) => ({ ...currentForm, messenger: event.target.value }))
                }
                className="w-full rounded-[1rem] border border-border/70 bg-secondary/40 px-4 py-4 text-foreground outline-none transition-all placeholder:text-muted-foreground/80 focus:border-primary/45 focus:ring-2 focus:ring-primary/15"
                placeholder="@username or +998..."
              />
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-muted-foreground">
              Preferred contact method
            </label>
            <div className="grid gap-3 lg:grid-cols-3">
              {contactMethods.map((method) => {
                const isSelected = form.preferredContact === method.id;

                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() =>
                      setForm((currentForm) => ({
                        ...currentForm,
                        preferredContact: method.id,
                      }))
                    }
                    className={`rounded-[1rem] border px-4 py-4 text-left transition-all ${
                      isSelected
                        ? "border-primary/45 bg-primary/10"
                        : "border-border/70 bg-secondary/40 hover:border-primary/25"
                    }`}
                  >
                    <p className="font-semibold">{method.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{method.helper}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.2rem] border border-primary/20 bg-primary/10 px-5 py-5">
            <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
              <span>Old total</span>
              <span className={totals.savings > 0 ? "line-through text-old-price" : ""}>
                {formatCurrency(totals.basePrice)}
              </span>
            </div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Final total</p>
                <p className="text-5xl font-bold text-gradient">
                  {formatCurrency(totals.finalPrice)}
                </p>
              </div>
              {totals.savings > 0 && (
                <div className="rounded-[1rem] bg-discount/15 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.18em] text-discount">You save</p>
                  <p className="text-2xl font-bold text-discount">
                    {formatCurrency(totals.savings)}
                  </p>
                </div>
              )}
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={!form.name || !form.phone || cart.length === 0}
            whileTap={{ scale: 0.98 }}
            className="inline-flex w-full items-center justify-center gap-3 rounded-[1.15rem] bg-gradient-primary px-5 py-4 text-base font-semibold text-primary-foreground shadow-glow transition-opacity disabled:cursor-not-allowed disabled:opacity-55"
          >
            <Send className="h-5 w-5" />
            Submit request
          </motion.button>
        </form>

        <aside className="space-y-4">
          <div className="rounded-[1.2rem] border border-border/70 bg-secondary/30 px-5 py-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Payload preview
            </p>
            <div className="mt-4 space-y-3">
              {payloadPreview.map((line) => (
                <div
                  key={`${line.service}-${line.package}`}
                  className="flex items-center justify-between gap-3 rounded-[1rem] border border-border/60 bg-card/60 px-4 py-4"
                >
                  <div>
                    <p className="font-semibold">{line.package}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{line.service}</p>
                  </div>
                  <span className="text-lg font-bold">{formatCurrency(line.total)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.2rem] border border-border/70 bg-secondary/30 px-5 py-5">
            <div className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 h-4 w-4 text-primary" />
              <p className="text-sm leading-7 text-muted-foreground">
                This version stores the full lead payload locally. You can later connect the same
                structure to a backend, CRM, Firebase, or Google Sheets without changing the UI.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </motion.section>
  );
};

export default ContactForm;
