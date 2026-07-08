import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showroom from "./components/Showroom";
import PreOrder from "./components/PreOrder";
import SizeGuide from "./components/SizeGuide";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative bg-ink min-h-screen">
      <div className="grain-overlay" />
      <Navbar />
      <Hero />
      <Showroom />
      <PreOrder />
      <SizeGuide />
      <Reviews />
      <Footer />
    </div>
  );
}
