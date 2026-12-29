import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { site } from "@/data/site";
import { ComicReveal } from "@/components/ui/ComicReveal";

const links = [
  { label: "GitHub", text: "github.com/AkprasadoP", href: site.social.github },
  { label: "LinkedIn", text: "linkedin.com/in/akprasad14", href: site.social.linkedin },
  { label: "X", text: "x.com/AshishKrPrasad3", href: site.social.x },
];

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    if (!accessKey) {
      toast({
        title: "Channel offline",
        description:
          "Contact form is not configured. Email me directly instead.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: `Portfolio message from ${form.name.trim()}`,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Submission failed");
      }

      toast({
        title: "Message queued",
        description: "Thanks for reaching out — I'll get back to you.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      toast({
        title: "Transmission failed",
        description: "Something went wrong. Try emailing me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="band band--red">
      <div className="wrap">
        <p className="caption-box">Open channel</p>
        <h2 className="mt-4">
          <a href={`mailto:${site.email}`} className="talk-link">
            Let’s talk
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="11" aria-hidden="true">
              <path d="M12 52 50 14M18 12h34v34" />
            </svg>
          </a>
        </h2>

        <ComicReveal className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <p className="max-w-[32ch] text-2xl font-medium leading-snug tracking-tight">
              {site.openToProjects
                ? "Have a well-defined engineering problem? Tell me what it should do and where it is stuck."
                : "Working on something in backend, AI or real-time systems? I’d like to hear about it."}
            </p>

            <dl className="mt-9 border-t-2 border-ink text-[17px] leading-relaxed">
              <div className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold">Now</dt>
                <dd>{site.currentRole}</dd>
              </div>
              <div className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold">Location</dt>
                <dd>{site.location}</dd>
              </div>
              <div className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold">Good at</dt>
                <dd>
                  {site.strengths.map((item) => (
                    <span key={item} className="block">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="text-link break-all">
                    {site.email}
                  </a>
                </dd>
              </div>
              {links.map((link) => (
                <div key={link.label} className="grid gap-1 border-b-2 border-ink py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-bold">{link.label}</dt>
                  <dd>
                    <a href={link.href} target="_blank" rel="noreferrer" className="text-link break-all">
                      {link.text}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <form onSubmit={handleSubmit} className="card self-start p-6 sm:p-9">
            <p className="text-[17px] leading-relaxed text-muted">
              Email is fastest. Or leave a message here and it lands straight in
              my inbox.
            </p>
            <div className="mt-6 space-y-5">
              <label className="block text-[15px] font-bold">
                Name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="field font-normal"
                />
              </label>
              <label className="block text-[15px] font-bold">
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="field font-normal"
                />
              </label>
              <label className="block text-[15px] font-bold">
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="field resize-y font-normal"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button type="submit" disabled={isSubmitting} className="btn-system btn-system-primary">
                  {isSubmitting ? "Sending…" : "Send message"}
                </button>
                <p className="text-[15px] text-muted">I reply within about 48 hours.</p>
              </div>
            </div>
          </form>
        </ComicReveal>
      </div>
    </section>
  );
};
