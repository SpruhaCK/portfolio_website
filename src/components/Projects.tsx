import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "HawkGrid",
    description: "A Secure Multi-Cloud Orchestration Layer for Behavioral Anomaly Detection and Tactical Incident Response in Defense Networks ",
    tags: ["Terraform", "Kubernetes", "PyTorch", "Flask/FastAPI", "AWS", "Azure", "Docker"],
    image: "https://sptel.com/wp-content/uploads/2024/03/Product_Cloud_Connect.jpg",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: " PDFStruct: Hybrid PDF Structure Extraction",
    description: " Developed an ETL pipeline to extract headings, tables, lists from PDFs into JSON, applied OCR, K-Means and Docker",
    tags: ["Python", "Docker", "Machien Learning", "OCR"],
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop",
    demoUrl: "#",
    githubUrl: "https://github.com/SpruhaCK/adobe-hackathon-round1A",
  },
  {
    id: 3,
    title: "Multidisciplinary Course Credit Management System",
    description: "Created a platform to manage credits and enrollments across institutions",
    tags: ["Node.js", "MongoDB", "React", "REST API"],
    image: "https://static.wemakescholars.com/images/blog/topprofessionalitcoursetopursueincollege.webp",
    demoUrl: "#",
    githubUrl: "https://github.com/SpruhaCK/ABC-Website-UMIT",
  },
  // {
  //   id: 4,
  //   title: "Weather Dashboard",
  //   description: "Real-time weather tracking dashboard with forecasts, maps, and historical data visualization.",
  //   tags: ["React", "Chart.js", "Weather API"],
  //   image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=500&fit=crop",
  //   demoUrl: "#",
  //   githubUrl: "#",
  // },
  // {
  //   id: 5,
  //   title: "Social Media Analytics",
  //   description: "Comprehensive analytics platform for tracking social media performance and engagement metrics.",
  //   tags: ["Next.js", "PostgreSQL", "D3.js"],
  //   image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
  //   demoUrl: "#",
  //   githubUrl: "#",
  // },
  // {
  //   id: 6,
  //   title: "Portfolio Builder",
  //   description: "Drag-and-drop portfolio builder with customizable themes and automatic deployment.",
  //   tags: ["React", "TypeScript", "Vercel"],
  //   image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop",
  //   demoUrl: "#",
  //   githubUrl: "#",
  // },
];

const ProjectCard = ({ project }: { project: typeof projects[0] }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className={`group overflow-hidden bg-card transition-all duration-300 ${
        isHovered ? "glitter-border" : "border-border"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-video">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div 
          className={`absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
        <div 
          className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => window.open(project.demoUrl, '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            View Project
          </Button> */}
          <Button
            size="sm"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => window.open(project.githubUrl, '_blank')}
          >
            <Github className="w-4 h-4 mr-2" />
            Code
          </Button>
        </div>
      </div>
      
      <div className="p-6 space-y-3">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-secondary text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          My <span className="text-primary">Projects</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
