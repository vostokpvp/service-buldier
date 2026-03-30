import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import { type SelectedService } from "@/data/services";

interface ContactFormProps {
  cart: SelectedService[];
}

const ContactForm = ({ cart }: ContactFormProps) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    messenger: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, send this data to a backend
    console.log("Submission:", { ...form, cart });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-8 rounded-xl bg-card border border-discount/30 shadow-card text-center"
      >
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-discount/20 flex items-center justify-center">
          <Check className="w-8 h-8 text-discount" />
        </div>
        <h3 className="text-xl font-bold font-heading mb-2">Request Submitted!</h3>
        <p className="text-muted-foreground">
          We'll get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-xl bg-card border border-border shadow-card space-y-5"
    >
      <h3 className="text-xl font-bold font-heading">Submit Your Request</h3>
      <p className="text-sm text-muted-foreground">
        Fill in your details and we'll contact you with a final quote.
      </p>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1.5">
          Name *
        </label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
          placeholder="John Doe"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1.5">
          Phone *
        </label>
        <input
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
          placeholder="+1 (555) 000-0000"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1.5">
          Telegram / WhatsApp (optional)
        </label>
        <input
          type="text"
          value={form.messenger}
          onChange={(e) => setForm((p) => ({ ...p, messenger: e.target.value }))}
          className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
          placeholder="@username"
        />
      </div>

      <motion.button
        type="submit"
        disabled={!form.name || !form.phone || cart.length === 0}
        className="w-full py-4 rounded-xl bg-gradient-primary text-primary-foreground font-semibold text-lg shadow-glow hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
        whileTap={{ scale: 0.98 }}
      >
        <Send className="w-5 h-5" /> Submit Request
      </motion.button>
    </motion.form>
  );
};

export default ContactForm;
