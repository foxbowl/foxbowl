import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { BrandJourney } from "./components/BrandJourney";
import { About } from "./components/About";
import { Products } from "./components/Products";
import { FlavourShowcase } from "./components/FlavourShowcase";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Testimonials } from "./components/Testimonials";
import { Seasonal } from "./components/Seasonal";
import { Catering } from "./components/Catering";
import { Footer } from "./components/Footer";
import { ProductDetails } from "./components/ProductDetails";
import { Shop } from "./pages/Shop";
import { Contact } from "./components/Contact";
import { Recipe } from "./components/Recipe";
import { motion, useScroll, useSpring } from "motion/react";
import { useLenis } from "./hooks/useLenis";
import { ProductSelectionProvider } from "./context/ProductSelectionContext";


function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 50);
  }, [location]);

  return null;
}

function LandingPage() {
  return (
    <ProductSelectionProvider>
      <Navbar />
      <Hero />
      <BrandJourney />
      <About />
      <Products />
      <FlavourShowcase />
      <WhyChooseUs />
      <Seasonal />
      {/* <Favorites /> */}
      <Catering />
      {/* <Dining /> */}
      <Footer />
    </ProductSelectionProvider>
  );
}

export default function App() {
  useLenis();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div
      className="min-h-screen w-full font-['Inter',sans-serif] text-stone-800 selection:bg-brand-500 selection:text-white"
      style={{
        background: "linear-gradient(135deg, #f7f4ef, #f6f6f6, #eaeef1)"
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600&family=Lexend:wght@600&family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Inter:wght@400;500;600;700&display=swap');
      `}</style>

      {/* Subtle Texture Blur for depth */}
      <div className="fixed inset-0 bg-white/10 backdrop-blur-[100px] pointer-events-none z-0"></div>

      {/* Global Context Provider / Switch Wrapper */}
      <div className="relative z-10">
        <ScrollToTop />
        <Switch>
          <Route path="/" component={LandingPage} />
          <Route path="/shop" component={Shop} />
          <Route path="/products" component={Shop} />
          <Route path="/product" component={Shop} />
          <Route path="/contact" component={Contact} />
          <Route path="/recipe" component={Recipe} />
          <Route path="/product/:id" component={ProductDetails} />
          {/* Fallback */}
          <Route component={LandingPage} />
        </Switch>
      </div>
    </div>
  );
}
