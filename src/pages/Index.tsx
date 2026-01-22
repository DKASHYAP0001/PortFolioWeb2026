import Navigation from "@/Navigation";
import HeroSection from "@/HeroSection";
import AboutSection from "@/AboutSection";
import WorkSection from "@/WorkSection";
import SkillsSection from "@/SkillsSection";
import ContactSection from "@/ContactSection";
import Footer from "@/Footer";

const Index = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navigation />
            <main>
                <HeroSection />
                <AboutSection />
                <WorkSection />
                <SkillsSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
};

export default Index;
