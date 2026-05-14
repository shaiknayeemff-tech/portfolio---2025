import { Play, MoreHorizontal, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  duration: string;
  demoUrl?: string;
  codeUrl?: string;
  isPopular?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Yoga Pose Detection System",
    description: "AI-Driven Insights using deep learning models like VGG16, DenseNet, and MobileNet",
    technologies: ["Python", "Django", "Deep Learning", "AWS"],
    duration: "4:45",
    isPopular: true,
    demoUrl: "https://github.com/Nayeem-stud/Project_yoga/blob/main/Project%20Documentation/Project%20Documentation.pdf",
    codeUrl: "https://github.com/Nayeem-stud/Project_yoga"
  },
  {
    id: 2,
    title: "Doctor Appointment System",
    description: "Full-stack system using React.js, Node.js, and Express.js with real-time booking",
    technologies: ["React", "Node.js", "Express", "Supabase"],
    duration: "4:12",
    isPopular: true,
    demoUrl: "https://chrono-med-appointments.lovable.app/",
    codeUrl: "https://github.com/Nayeem-stud/chrono-med-appointments"
  },
  {
    id: 3,
    title: "College Event Management System",
    description: "MERN stack application with Socket.io for real-time communication",
    technologies: ["MERN Stack", "Socket.io", "Handlebars"],
    duration: "3:28",
    demoUrl: "https://github.com/Nayeem-stud/Event-Managment-System/blob/main/Project-Documentation.pdf",
    codeUrl: "https://github.com/Nayeem-stud/Event-Managment-System"
  },
  {
    id: 4,
    title: "Face Emotion Detection",
    description: "AI-powered real-time emotion detection through images",
    technologies: ["AI", "ML", "MERN Stack", "VITE"],
    duration: "2:56",
    demoUrl: "#",
    codeUrl: "#"
  },
  {
    id: 5,
    title: "Movie Search Platform",
    description: "Interactive platform for entertainment discovery with real-time API integration",
    technologies: ["Full Stack", "API Integration"],
    duration: "3:34",
    demoUrl: "https://movie-search-information.netlify.app/",
    codeUrl: "https://github.com/Nayeem-stud/To-Do-List"
  }
];

export function ProjectsSection() {
  const openLink = (url: string) => {
    if (url === "#") return;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="projects" className="px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-foreground">Popular Tracks</h2>
        <Button variant="link" className="text-muted-foreground hover:text-foreground">
          Show all
        </Button>
      </div>

      <div className="space-y-2">
        {projects.map((project, index) => (
          <Card 
            key={project.id}
            className="group bg-transparent hover:bg-spotify-hover border-0 rounded-lg p-4 transition-all duration-200"
          >
            <div className="flex items-center gap-4">
              {/* Track Number / Play Button */}
              <div className="w-8 flex items-center justify-center">
                <span className="text-muted-foreground group-hover:hidden">
                  {index + 1}
                </span>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="hidden group-hover:flex h-8 w-8 text-foreground hover:text-primary transition-all duration-200"
                  onClick={() => openLink(project.demoUrl || "https://example.com/")}
                >
                  <Play className="h-4 w-4 fill-current" />
                </Button>
              </div>

              {/* Project Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-foreground truncate group-hover:text-primary cursor-pointer">
                    {project.title}
                  </h3>
                  {project.isPopular && (
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate mt-1">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span key={idx} className="text-xs bg-spotify-card text-muted-foreground px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-xs text-muted-foreground">+{project.technologies.length - 3} more</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {project.demoUrl && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => openLink(project.demoUrl!)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                )}
                {project.codeUrl && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => openLink(project.codeUrl!)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Github className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>

              {/* Duration */}
              <div className="text-sm text-muted-foreground w-16 text-right">
                {project.duration}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
