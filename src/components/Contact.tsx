import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Calendar, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { GlassCard } from "./ui-premium/GlassCard";
import { FloatingObject } from "./ui-premium/FloatingObject";
import Caller_image from "../assets/homepage/caller_image.png";

gsap.registerPlugin(ScrollTrigger);

const fieldClass =
  "w-full rounded-xl border border-charcoal-600/15 bg-white/70 px-4 py-3 font-body text-charcoal-800 outline-none transition-colors placeholder:text-charcoal-600/40 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

export function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    quantityRequired: "",
    businessType: "Retailer",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const mainRef = useRef<HTMLElement>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSuccessMessage("We've received your message. Our team will reach out soon!");
      setFormData({
        fullName: "",
        phoneNumber: "",
        email: "",
        quantityRequired: "",
        businessType: "Retailer",
        message: "",
      });
    } catch (submitError) {
      console.error(submitError);
      setError("Error submitting form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const words = main.querySelectorAll("[data-word]");
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(".contact-eyebrow", { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 });
    tl.fromTo(
      words,
      { yPercent: 120, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.07 },
      "-=0.25"
    );
    tl.fromTo(".contact-sub", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.35");

    // Panels drift apart at different scroll speeds instead of firing once,
    // so the split reads as scroll-position-driven, not a timed reveal.
    const formSlide = gsap.fromTo(
      ".contact-form-panel",
      { xPercent: -8, opacity: 0.4, filter: "blur(10px)" },
      {
        xPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        ease: "none",
        scrollTrigger: { trigger: ".contact-panels", start: "top 85%", end: "top 30%", scrub: true },
      }
    );
    const asideSlide = gsap.fromTo(
      ".contact-aside-panel",
      { xPercent: 8, opacity: 0.4, filter: "blur(10px)" },
      {
        xPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        ease: "none",
        scrollTrigger: { trigger: ".contact-panels", start: "top 85%", end: "top 30%", scrub: true },
      }
    );
    const asideParallax = gsap.to(".contact-aside-panel", {
      yPercent: -6,
      ease: "none",
      scrollTrigger: { trigger: ".contact-panels", start: "top bottom", end: "bottom top", scrub: true },
    });

    return () => {
      tl.kill();
      [formSlide, asideSlide, asideParallax].forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  return (
    <>
      <Navbar />

      <main
        ref={mainRef}
        className="relative overflow-hidden bg-gradient-to-br from-cream-50 via-cream-100 to-brand-50/40 pt-[120px] pb-24 px-6 md:px-10"
      >
        <FloatingObject
          shape="icosahedron"
          color="#ff7a00"
          size={260}
          speed={0.8}
          opacity={0.35}
          className="pointer-events-none absolute -right-16 top-24 hidden lg:block"
        />
        <FloatingObject
          shape="torus"
          color="#ffd7a3"
          size={160}
          speed={1.1}
          opacity={0.25}
          className="pointer-events-none absolute -left-10 bottom-10 hidden lg:block"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="contact-eyebrow inline-flex items-center gap-2 rounded-full bg-brand-50 border border-brand-200/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
              Get in Touch
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] text-charcoal-900 sm:text-5xl">
              {["Contact", "FoxBowl."].map((word) => (
                <span key={word} className="mr-3 inline-block overflow-hidden align-bottom last:mr-0">
                  <span data-word className="inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </h1>
            <p className="contact-sub mt-5 font-body text-lg text-charcoal-600">
              Share your requirement and our team will connect with you for pricing, availability, and delivery support.
            </p>
          </div>

          <section className="contact-panels grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_1fr]">
            <GlassCard static className="contact-form-panel p-6 md:p-10">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-2 block font-body text-sm font-medium text-charcoal-800">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={fieldClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block font-body text-sm font-medium text-charcoal-800">
                    Phone Number (Important)
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className={`${fieldClass} border-2 border-brand-500 focus:border-brand-500`}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block font-body text-sm font-medium text-charcoal-800">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    className={fieldClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block font-body text-sm font-medium text-charcoal-800">
                    Quantity Required
                  </label>
                  <input
                    type="text"
                    name="quantityRequired"
                    value={formData.quantityRequired}
                    onChange={handleChange}
                    placeholder="Example: 200 packs"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block font-body text-sm font-medium text-charcoal-800">
                    Business Type
                  </label>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    className={fieldClass}
                  >
                    <option>Retailer</option>
                    <option>Distributor</option>
                    <option>Personal Use</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block font-body text-sm font-medium text-charcoal-800">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us your requirement..."
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                {error ? (
                  <div className="md:col-span-2 rounded-xl bg-red-50 px-4 py-3 font-body font-medium text-red-600">
                    {error}
                  </div>
                ) : null}

                {successMessage ? (
                  <div className="md:col-span-2 flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-3 font-body font-medium text-brand-700">
                    <CheckCircle2 size={18} className="shrink-0" />
                    {successMessage}
                  </div>
                ) : null}

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-full bg-brand-500 px-8 py-3 font-body font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)] transition-all hover:bg-brand-600 hover:shadow-[0_14px_36px_rgba(255,122,0,0.5)] disabled:opacity-60"
                  >
                    {loading ? "Submitting..." : "Submit Inquiry"}
                  </button>
                </div>
              </form>
            </GlassCard>

            <aside className="contact-aside-panel space-y-6">
              <GlassCard dark className="p-7 md:p-8">
                <h2 className="mb-5 font-display text-2xl text-cream-50">Contact Details</h2>
                <div className="space-y-5 font-body text-cream-100/90">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 rounded-lg bg-brand-500 p-2 text-white">
                      <Phone size={18} />
                    </span>
                    <p>+91 6356364600</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 rounded-lg bg-brand-500 p-2 text-white">
                      <Mail size={18} />
                    </span>
                    <p>foxbowlexport@gmail.com</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 rounded-lg bg-brand-500 p-2 text-white">
                      <MapPin size={18} />
                    </span>
                    <p>SURAT, Gujarat-395006, India</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 rounded-lg bg-brand-500 p-2 text-white">
                      <Calendar size={18} />
                    </span>
                    <p>
                      Open 8am-5pm IST <br />
                      MON-FRI
                    </p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="overflow-hidden p-2">
                <img
                  src={Caller_image}
                  alt="FoxBowl contact visual"
                  className="w-full rounded-2xl object-cover"
                />
              </GlassCard>
            </aside>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
