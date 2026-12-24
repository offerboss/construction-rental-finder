import type { Metadata } from "next";
import Benefits from "./components/Benefits";
import CtaBanner from "./components/CtaBanner";
import EquipmentCategories from "./components/EquipmentCategories";
import FeaturedLocations from "./components/FeaturedLocations";
import Hero from "./components/Hero";
import RentalCompanyCTA from "./components/RentalCompanyCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <EquipmentCategories />
      <FeaturedLocations />
      <CtaBanner
        title="Not Sure Which Company to Call?"
        text="Tell us the equipment, the jobsite and your dates, and request rental options for your project."
        buttonLabel="Request Rental Options"
        inquiryPlacement="homepage_section_cta"
      />
      <Benefits />
      <RentalCompanyCTA />
    </>
  );
}
