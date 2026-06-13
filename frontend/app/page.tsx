import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RateStrip from "@/components/RateStrip";
import FeaturedCollections from "@/components/FeaturedCollections";
import LatestDesigns from "@/components/LatestDesigns";
import WhySriLakhan from "@/components/WhySriLakhan";
import OffersAnnouncements from "@/components/OffersAnnouncements";
import VisitStore from "@/components/VisitStore";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <RateStrip />
      <FeaturedCollections />
      <LatestDesigns />
      <WhySriLakhan />
      <OffersAnnouncements />
      <VisitStore />
      <ContactSection />
      <Footer />
    </>
  );
}