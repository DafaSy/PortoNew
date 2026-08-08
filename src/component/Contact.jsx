import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { useToast } from "../hooks/use-toast.js";

const contactItems = [
  { label: "Email", value: "dafadafa2211@gmail.com", href: "mailto:dafadafa2211@gmail.com", Icon: Mail },
  { label: "Phone", value: "+62 896 3562 6892", href: "tel:+6289635626892", Icon: Phone },
  { label: "Location", value: "South Jakarta, Indonesia", href: "https://maps.google.com/?q=Jakarta+Selatan", Icon: MapPin },
];

export const Contact = () => {
  const { toast } = useToast();
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
    toast({ title: "Opening your email app", description: "Your message has been prepared for you." });
    window.location.href = `mailto:dafadafa2211@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-secondary/20 px-4 py-28">
      <div className="absolute left-0 top-1/3 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />
      <div className="container relative mx-auto max-w-6xl">
        <div className="text-center"><p className="section-kicker">Start a conversation</p><h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Let’s turn information into action.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">Have a role, research question, operational challenge, or cross-functional project? I’d be glad to learn more.</p></div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="surface-card rounded-3xl p-7 text-left md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Contact details</p>
            <h3 className="mt-4 text-3xl font-semibold">Ready when you are.</h3>
            <p className="mt-3 leading-7 text-muted-foreground">I’m currently open to opportunities in research, corporate planning, operations, data analysis, administration, and technology-enabled work.</p>
            <div className="mt-8 space-y-3">
              {contactItems.map(({ label, value, href, Icon }) => <a key={label} href={href} target={label === "Location" ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-background/50 p-4 transition-all hover:border-primary/50 hover:bg-primary/5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Icon size={19} /></span><span><span className="block text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</span><span className="mt-1 block font-medium group-hover:text-primary">{value}</span></span></a>)}
            </div>
            <div className="mt-8 flex gap-3"><a href="https://github.com/DaffSy" target="_blank" rel="noreferrer" className="rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary">GitHub ↗</a><a href="https://www.linkedin.com/in/dafa-syachrullah-907598181/" target="_blank" rel="noreferrer" className="rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary">LinkedIn ↗</a></div>
          </div>
          <div className="surface-card rounded-3xl p-7 text-left md:p-9">
            <div className="mb-7 flex items-center justify-between"><div><p className="text-sm text-primary">Tell me about the opportunity</p><h3 className="mt-1 text-2xl font-semibold">Send a message</h3></div><ArrowUpRight className="text-primary" /></div>
            <form className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <label className="text-sm font-medium">Your name<input required name="name" placeholder="Dafa Syachrullah" className="mt-2 w-full rounded-xl border border-input bg-background/70 px-4 py-3 font-normal outline-none transition focus:ring-2 focus:ring-primary/60" /></label>
              <label className="text-sm font-medium">Your email<input required name="email" type="email" placeholder="hello@example.com" className="mt-2 w-full rounded-xl border border-input bg-background/70 px-4 py-3 font-normal outline-none transition focus:ring-2 focus:ring-primary/60" /></label>
              <label className="text-sm font-medium sm:col-span-2">Your message<textarea required name="message" placeholder="Hello, I’d like to discuss a role or project involving..." className="mt-2 min-h-40 w-full resize-none rounded-xl border border-input bg-background/70 px-4 py-3 font-normal outline-none transition focus:ring-2 focus:ring-primary/60" /></label>
              <button className="cosmic-button inline-flex items-center justify-center gap-2 sm:col-span-2">Send via email <Send size={17} /></button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
