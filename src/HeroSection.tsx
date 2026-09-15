import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {


  const dwnLoad_cv = () => {

    window.open('https://drive.google.com/file/d/1CF5hkXqw8sHbIvg5-QsWK3vFS2QRK4rr/view?usp=drive_link', '_blank');
  }


  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-glow opacity-50 animate-pulse-glow pointer-events-none" />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Tagline */}
          <div className="animate-fade-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            <span className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-body tracking-wider mb-8">
              CREATIVE DEVELOPER & DESIGNER
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display font-bold leading-[0.9] tracking-tight mb-8">
            <span className="block text-5xl md:text-7xl lg:text-8xl animate-fade-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
              Hi, I'm <span className="text-gradient">Dev</span>
            </span>
            <span className="block text-4xl md:text-6xl lg:text-7xl text-muted-foreground mt-4 animate-fade-up opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
              I craft digital experiences
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-body leading-relaxed animate-fade-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
            A passionate developer focused on creating beautiful, functional, and user-centered digital experiences. Currently based in Jaipur(Raj).
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
            <Button variant="hero" size="xl">
              View My Work
            </Button>
            <Button variant="outline" size="xl">
              {/* Download CV */}
              <button
                onClick={dwnLoad_cv}
                // className="btn"
              >
                Download CV
                </button>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <a href="#about" className="flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors">
            <span className="text-xs font-body tracking-widest mb-2">SCROLL</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
