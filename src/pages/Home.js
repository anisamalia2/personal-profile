import React from "react";
import ProfileCard from "../components/ProfileCard";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import PortfolioSection from "../components/PortfolioSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <ProfileCard />
      <AboutSection />
      <SkillsSection />
      <PortfolioSection />
      <Footer />
    </main>
  );
}
