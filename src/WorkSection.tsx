import ProjectCard from "./ProjectCard";

const WorkSection = () => {
  const projects = [ 
    {
      title: "E-Commerce Platform",
      description: "A modern shopping experience with real-time inventory, seamless checkout, and personalized recommendations.",
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&q=80",
      tags: ["React", "Node.js", "Stripe", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      title: "AI Dashboard",
      description: "Analytics dashboard with machine learning insights and data visualization.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      tags: ["TypeScript", "D3.js", "Python"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Mobile Banking App",
      description: "Secure and intuitive mobile banking with biometric authentication.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
      tags: ["React Native", "Firebase", "Plaid"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Creative Portfolio",
      description: "Award-winning portfolio showcasing creative work with immersive animations.",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
      tags: ["Next.js", "Framer Motion", "Three.js"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Task Management",
      description: "Collaborative project management tool with real-time updates and team features.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
      tags: ["Vue.js", "GraphQL", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ];

  return (
    <section id="work" className="py-32 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
            Featured Projects
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Selected <span className="text-gradient">Work</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
