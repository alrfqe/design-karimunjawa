import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Destinations from "@/components/Destinations";
import Tours from "@/components/Tours";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Blogs from "@/components/Blogs";
import FAQ from "@/components/FAQ";
import TravelStories from "@/components/TravelStories";
import Conversion from "@/components/Conversion";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Destinations />
      <Tours />
      <WhyUs />
      <Testimonials />
      <Blogs />
      <FAQ />
      <TravelStories />
      <Conversion />
      <Footer />
    </>
  );
}
