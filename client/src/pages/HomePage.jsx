import { lazy, Suspense } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Lazy load heavy sections
const HeroSection = lazy(() => import("../components/HeroSection"));
const FeaturedProducts = lazy(() => import("../components/FeaturedProducts"));
const BMICalculator = lazy(() => import("../components/BMICalculator"));
const StatsSection = lazy(() => import("../components/StatsSection"));
const InstagramSection = lazy(() => import("../components/InstagramSection"));

const HomePage = () => {
  return (
    <div className="bg-black text-white">

      <Navbar />

      {/* LOADING WRAPPER */}
      <Suspense
        fallback={
          <div className="text-center py-20 text-gray-400">
            Loading...
          </div>
        }
      >

        <HeroSection />

        <FeaturedProducts />

        <BMICalculator />

        <StatsSection />

        <InstagramSection />

      </Suspense>

      <Footer />

    </div>
  );
};

export default HomePage;