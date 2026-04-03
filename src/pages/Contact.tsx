import { useState } from "react";
import { Mail, MapPin, MessageCircle, Send, Clock } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent("Hi Redratech, I'd like to discuss a project.")}`;

  return (
    <div>
      <section className="py-24 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary font-semibold text-sm mb-3 uppercase tracking-wider">Contact</p>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-6 text-foreground">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Have a project in mind? Let's talk about it.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="font-heading font-bold text-2xl mb-6 text-foreground">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Name</label>
                  <input
                    type="text"
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Email</label>
                  <input
                    type="email"
                    maxLength={255}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Message</label>
                  <textarea
                    rows={5}
                    maxLength={1000}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full gradient-bg py-3.5 rounded-xl font-semibold text-primary-foreground hover:opacity-90 transition-all hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Send size={16} /> Send Message
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <h2 className="font-heading font-bold text-2xl mb-6 text-foreground">Contact Info</h2>
              
              {[
                { icon: Mail, label: "Email", value: "redratech@gmail.com", href: "mailto:redratech@gmail.com" },
                { icon: MapPin, label: "Location", value: "Tamil Nadu, India" },
                { icon: Clock, label: "Response Time", value: "Within 24 hours" },
              ].map((item, i) => (
                <div key={i} className="glass-card p-5 rounded-2xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                    <item.icon size={20} className="text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-muted-foreground text-sm hover:text-primary transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-muted-foreground text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="glass-card p-6 rounded-2xl border-primary/20">
                <h3 className="font-heading font-semibold mb-3 flex items-center gap-2 text-foreground">
                  <MessageCircle size={18} className="text-primary" /> WhatsApp
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Prefer chatting? Reach us directly on WhatsApp for quick responses.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 gradient-bg text-primary-foreground px-6 py-2.5 rounded-xl font-medium text-sm transition-all hover:opacity-90 hover:shadow-lg"
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
