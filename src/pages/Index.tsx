import { Link } from "react-router-dom";
import { Code, ShoppingCart, Monitor, Palette, Zap, DollarSign, PenTool, Headphones, Star, ArrowRight, CheckCircle2 } from "lucide-react";
import logo from "@/assets/logo.png";

const services = [
  { icon: Code, title: "Website Development", desc: "Custom, responsive websites built with modern technologies.", color: "from-primary to-primary" },
  { icon: ShoppingCart, title: "E-commerce Development", desc: "Online stores that convert visitors into customers.", color: "from-secondary to-secondary" },
  { icon: Monitor, title: "Web Applications", desc: "Scalable web apps tailored to your business needs.", color: "from-primary to-secondary" },
  { icon: Palette, title: "UI/UX Design", desc: "Beautiful, intuitive interfaces that users love.", color: "from-secondary to-primary" },
];

const whyUs = [
  { icon: Zap, title: "Fast Delivery", desc: "Get your project launched on time, every time." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Premium quality at prices that work for startups." },
  { icon: PenTool, title: "Modern Design", desc: "Cutting-edge designs that set you apart." },
  { icon: Headphones, title: "Reliable Support", desc: "We're here for you even after launch." },
];



const testimonials = [
  { name: "Arun Kumar", role: "Founder, TechStart", text: "Redratech delivered our website ahead of schedule. The design quality exceeded our expectations. Highly recommended!", rating: 5 },
  { name: "Priya Sharma", role: "CEO, ShopEase", text: "Our e-commerce store has seen a 40% increase in conversions since the redesign. Amazing work by the team!", rating: 5 },
  { name: "Vikram Raj", role: "Director, EduLearn", text: "Professional, responsive, and creative. Redratech transformed our online presence completely.", rating: 5 },
];

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "30+", label: "Happy Clients" },
  { value: "3+", label: "Years Experience" },
  { value: "99%", label: "Client Satisfaction" },
];

const Index = () => (
  <div>
    {/* Hero */}
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-3xl" />
      <div className="container mx-auto px-4 relative z-10 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 text-sm font-medium animate-fade-up">
              <Zap size={14} /> Software & Web Development Company
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6 animate-fade-up text-foreground" style={{ animationDelay: "0.1s" }}>
              Build Your Digital Future with{" "}
              <span className="gradient-text">Redratech</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              We create modern websites, web apps, and digital solutions for businesses and startups.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Link to="/contact" className="gradient-bg px-8 py-3.5 rounded-xl font-semibold text-primary-foreground hover:opacity-90 transition-all hover:shadow-xl shadow-primary/20">
                Get Started
              </Link>
              <Link to="/services" className="bg-card border border-border px-8 py-3.5 rounded-xl font-semibold text-foreground hover:border-primary/40 transition-all hover:shadow-md">
                Our Services
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-heading font-bold gradient-text">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/60">
                <img src={logo} alt="Redratech" className="w-full h-[420px] object-contain p-12" width={1920} height={1080} />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card p-4 shadow-xl flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-semibold">50+ Projects</p>
                  <p className="text-xs text-muted-foreground">Successfully Delivered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Services Overview */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm mb-3 uppercase tracking-wider">What We Do</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">Our Services</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">End-to-end digital solutions to bring your ideas to life.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div key={i} className="glass-card-hover p-7 group">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <s.icon size={26} className="text-primary-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-24 section-alt">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-secondary font-semibold text-sm mb-3 uppercase tracking-wider">Why Choose Us</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">Built for Results</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyUs.map((w, i) => (
            <div key={i} className="text-center group">
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-secondary/20 transition-colors">
                <w.icon size={28} className="text-secondary" />
              </div>
              <h3 className="font-heading font-semibold mb-2 text-foreground">{w.title}</h3>
              <p className="text-muted-foreground text-sm">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>



    {/* Testimonials */}
    <section className="py-24 section-alt">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-secondary font-semibold text-sm mb-3 uppercase tracking-wider">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card-hover p-7">
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-foreground">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="gradient-bg p-12 md:p-16 text-center rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-background/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-background/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-primary-foreground">
              Start Your Project Today
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Ready to build something amazing? Let's turn your ideas into reality.
            </p>
            <Link to="/contact" className="bg-card text-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-card/90 transition-all inline-block shadow-lg">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Index;
