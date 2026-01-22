const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "TypeScript", "Next.js", "Vue.js", "Tailwind CSS", "Framer Motion"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "GraphQL", "REST APIs"],
    },
    {
      title: "Design",
      skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "UI/UX Design", "Prototyping"],
    },
    {
      title: "Tools",
      skills: ["Git", "Docker", "AWS", "Vercel", "CI/CD", "Agile/Scrum"],
    },
  ];

  return (
    <section id="skills" className="py-32 relative bg-card/50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
            Expertise
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="p-8 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all duration-500 hover-lift"
            >
              <h3 className="font-display text-xl font-semibold mb-6 text-gradient">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary group-hover:shadow-glow transition-all duration-300" />
                    <span className="text-muted-foreground font-body group-hover:text-foreground transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Marquee */}
        <div className="mt-20 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-12 mx-6">
                {["React", "TypeScript", "Node.js", "Python", "Figma", "AWS", "Docker", "GraphQL"].map((tech) => (
                  <span
                    key={`${i}-${tech}`}
                    className="text-4xl md:text-5xl font-display font-bold text-muted/20 hover:text-muted-foreground transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
