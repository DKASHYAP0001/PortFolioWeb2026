import { Sparkles, Code, Palette } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: Code,
      title: "Development",
      description: "Clean, efficient code with modern frameworks and best practices.",
    },
    {
      icon: Palette,
      title: "Design",
      description: "User-centered design with attention to detail and aesthetics.",
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Creative solutions that push boundaries and inspire.",
    },
  ];

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div>
            <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
              About Me
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              Turning ideas into
              <span className="text-gradient block">reality</span>
            </h2>
            <div className="space-y-6 text-muted-foreground font-body text-lg leading-relaxed">
              <p>
                With over 5 years of experience in web development and design, I specialize in creating digital products that not only look stunning but also deliver exceptional user experiences.
              </p>
              <p>
                My approach combines technical expertise with creative thinking, ensuring every project I work on achieves its goals while pushing the boundaries of what's possible.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border">
              <div>
                <span className="text-3xl md:text-4xl font-display font-bold text-gradient">5+</span>
                <p className="text-muted-foreground text-sm mt-2">Years Experience</p>
              </div>
              <div>
                <span className="text-3xl md:text-4xl font-display font-bold text-gradient">50+</span>
                <p className="text-muted-foreground text-sm mt-2">Projects Completed</p>
              </div>
              <div>
                <span className="text-3xl md:text-4xl font-display font-bold text-gradient">30+</span>
                <p className="text-muted-foreground text-sm mt-2">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="space-y-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift shadow-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-xl bg-gradient-gold">
                    <item.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground font-body">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
