import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { GlassCard } from "./ui-premium/GlassCard";
import { SectionHeading } from "./ui-premium/SectionHeading";
import { FloatingObject } from "./ui-premium/FloatingObject";
import Main_image from "../assets/contect/recipe_main.png"
import Bowle from "../assets/contect/bowle.png"

gsap.registerPlugin(ScrollTrigger);

type LanguageBlock = {
  language: string;
  title: string;
  steps: string[];
};

const methodBlocks: LanguageBlock[] = [
  {
    language: "Gujarati",
    title: "બનાવવાની રીત",
    steps: [
      "એક કડાઈમાં ઘી અથવા તેલ ગરમ કરો અને મખાનાને ધીમા તાપે ૬-૮ મિનિટ સુધી ક્રિસ્પી થાય ત્યાં સુધી શેકો.",
      "આગ બંધ કરો અને ગરમ મખાનાને એક અલગ બાઉલમાં નાખો.",
      "ચીઝ મેનિયા સીઝનીંગ ઉમેરો અને સારી રીતે મિક્સ કરો જેથી મસાલો મખાના પર સરખી રીતે ઢંકાઈ જાય.",
      "સ્વસ્થ, ક્રન્ચી, ચીઝી મખાનાનો આનંદ માણો.",
    ],
  },
  {
    language: "Marathi",
    title: "बनवण्याची पद्धत",
    steps: [
      "एका पॅनमध्ये तूप किंवा तेल गरम करा आणि मखाना मंद आचेवर ६-८ मिनिटे कुरकुरीत होईपर्यंत भाजून घ्या.",
      "आग बंद करा आणि गरम मखाना एका वेगळ्या भांड्यात काढा.",
      "चीज मॅनिया मसाला घाला आणि चांगले फेटून घ्या जेणेकरून मसाला मखान्याला समान रीतीने लेपित करेल.",
      "आरोग्यदायी, कुरकुरीत, चीज मखान्याचा आस्वाद घ्या.",
    ],
  },
  {
    language: "Tamil",
    title: "தயாரிக்கும் முறை",
    steps: [
      "ஒரு கடாயில் நெய் அல்லது எண்ணெயை சூடாக்கி, மக்கானாவை குறைந்த தீயில் 6-8 நிமிடங்கள் வறுக்கவும், அவை மொறுமொறுப்பாக மாறும் வரை.",
      "சுடரை அணைத்துவிட்டு, சூடான மக்கானாவை ஒரு தனி கிண்ணத்திற்கு மாற்றவும்.",
      "சீஸ் மேனியா மசாலாவைச் சேர்த்து, மசாலா மக்கானாவின் மேல் சமமாகப் பூசும் வகையில் நன்கு கிளறவும்.",
      "ஆரோக்கியமான, மொறுமொறுப்பான, சீஸி மக்கானாவை அனுபவிக்கவும்.",
    ],
  },
  {
    language: "Bangla",
    title: "তৈরির পদ্ধতি",
    steps: [
      "একটি প্যানে ঘি বা তেল গরম করে মাখনা কম আঁচে ৬-৮ মিনিট ভাজুন যতক্ষণ না এটি মুচমুচে হয়ে যায়।",
      "আঁচ বন্ধ করে গরম মাখনা একটি আলাদা পাত্রে রাখুন।",
      "চিজ ম্যানিয়া সিজনিং যোগ করুন এবং ভালো করে মেশান যাতে মশলা মাখনার উপর সমানভাবে লেপ দেয়।",
      "স্বাস্থ্যকর, মুচমুচে, চিজি মাখনা উপভোগ করুন।",
    ],
  },
  {
    language: "Telugu",
    title: "తయారీ విధానం",
    steps: [
      "ఒక పాన్‌లో నెయ్యి లేదా నూనె వేడి చేసి, మఖానాను తక్కువ మంట మీద 6-8 నిమిషాలు అవి క్రిస్పీగా మారే వరకు వేయించాలి.",
      "మంటను ఆపివేసి, వేడి మఖానాను ప్రత్యేక గిన్నెలోకి మార్చండి.",
      "చీజ్ మానియా మసాలా వేసి బాగా కలపండి, తద్వారా మసాలా మఖానాపై సమానంగా పూత పూయబడుతుంది.",
      "ఆరోగ్యకరమైన, క్రంచీ, చీజీ మఖానాను ఆస్వాదించండి.",
    ],
  },
];

export function Recipe() {
  // Replace these paths with your actual files (for example: "/images/method.jpg")
  const preparationImageSrc = Main_image;
  const bowlImageSrc = Bowle;

  const posterWrapRef = useRef<HTMLDivElement>(null);
  const stepsWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const poster = posterWrapRef.current;
    if (poster) {
      const img = poster.querySelector("img");
      const tween = gsap.fromTo(
        img,
        { filter: "blur(14px)", scale: 1.12, opacity: 0.5 },
        {
          filter: "blur(0px)",
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: poster, start: "top 90%", end: "top 35%", scrub: true },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }
  }, []);

  useEffect(() => {
    const wrap = stepsWrapRef.current;
    if (!wrap) return;

    // Each language card advances as its own scroll-driven segment, so
    // the reveal tracks scroll position directly rather than firing once.
    const cards = gsap.utils.toArray<HTMLElement>(".recipe-card", wrap);
    const tweens = cards.map((card) =>
      gsap.fromTo(
        card,
        { y: 70, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          ease: "none",
          scrollTrigger: { trigger: card, start: "top 92%", end: "top 55%", scrub: true },
        }
      )
    );

    const bowlTween = gsap.fromTo(
      ".recipe-bowl-image",
      { filter: "blur(12px)", scale: 1.15 },
      {
        filter: "blur(0px)",
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: ".recipe-bowl-card", start: "top 90%", end: "top 40%", scrub: true },
      }
    );
    const bowlParallax = gsap.to(".recipe-bowl-image", {
      yPercent: -10,
      ease: "none",
      scrollTrigger: { trigger: ".recipe-bowl-card", start: "top bottom", end: "bottom top", scrub: true },
    });

    return () => {
      [...tweens, bowlTween, bowlParallax].forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-gradient-to-b from-cream-50 via-cream-100 to-brand-50/30 pt-[130px] pb-24 px-6 md:px-10">
        <FloatingObject
          shape="torus"
          color="#ffb066"
          size={200}
          speed={0.9}
          opacity={0.3}
          className="pointer-events-none absolute -right-12 top-40 hidden lg:block"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="From Our Kitchen"
            heading="Method of Preparation"
            subheading="Cheese Mania Makhana — roasted crisp, dressed generously, ready in minutes."
            className="mx-auto mb-12 max-w-3xl"
          />

          <div ref={posterWrapRef}>
            <GlassCard static className="mb-10 overflow-hidden p-2">
              {preparationImageSrc ? (
                <img
                  src={Main_image}
                  alt="Method of preparation poster"
                  className="w-full rounded-2xl object-cover will-change-transform"
                />
              ) : (
                <div className="grid h-[220px] place-items-center rounded-2xl border-2 border-dashed border-brand-300 bg-brand-50 px-4 text-center text-charcoal-600 md:h-[320px]">
                  Add method poster image here
                </div>
              )}
            </GlassCard>
          </div>

          <div ref={stepsWrapRef} className="grid gap-6 md:grid-cols-2 md:items-stretch">
            {methodBlocks.map((block) => (
              <GlassCard key={block.language} className="recipe-card p-5 md:p-7">
                <h2 className="font-display text-xl font-semibold text-charcoal-800 md:text-2xl">
                  {block.language} — {block.title}
                </h2>
                <ol className="mt-4 list-decimal space-y-2 pl-5 font-body leading-relaxed text-charcoal-600">
                  {block.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </GlassCard>
            ))}

            <GlassCard className="recipe-bowl-card relative min-h-[320px] overflow-hidden p-2">
              {bowlImageSrc ? (
                <img
                  src={bowlImageSrc}
                  alt="Cheese makhana bowl"
                  className="recipe-bowl-image absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-2xl object-cover will-change-transform"
                />
              ) : (
                <div className="grid h-full min-h-[320px] place-items-center rounded-2xl border-2 border-dashed border-brand-300 bg-brand-50 px-4 text-center text-charcoal-600">
                  Add bowl image here (last card)
                </div>
              )}
            </GlassCard>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
