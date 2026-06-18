import Navbar from "./components/navbar";
import Hero from "./components/hero";
import ProblemSection from "./components/problem-section";
import FeaturesSection from "./components/features-section";
import TechStack from "./components/tech-stack";
import TargetUsers from "./components/target-users";
import CtaInterlude from "./components/cta-interlude";
import TeamSection from "./components/team-section";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProblemSection />
        <FeaturesSection />
        <TechStack />
        <TargetUsers />
        <CtaInterlude />
        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
