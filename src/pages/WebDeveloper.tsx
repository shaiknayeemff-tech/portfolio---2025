import { SpotifyLayout } from "@/components/SpotifyLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, MapPin, Award, Code, Globe } from "lucide-react";
import webDevAvatar from "@/assets/web-dev-avatar.jpg";

const WebDeveloper = () => {
  const webSkills = [
    { name: "HTML, CSS, JavaScript", level: "Proficient", color: "bg-orange-500" },
    { name: "MERN Stack", level: "Proficient", color: "bg-green-500" },
    { name: "Django", level: "Developing", color: "bg-blue-500" }
  ];

  const webProjects = [
    {
      title: "Doctor Appointment System",
      description: "Full Stack Development Using AI - A full-stack Doctor Appointment System using React.js, Node.js, and Express.js, enabling real-time appointment booking and role-based dashboards. Achieved an 80% reduction in response time and 30% streamlined coordination.",
      technologies: ["React", "Node.js", "Express", "Supabase"],
      demoUrl: "https://chrono-med-appointments.lovable.app/",
      codeUrl: "https://github.com/Nayeem-stud/chrono-med-appointments"
    },
    {
      title: "College Event Management System", 
      description: "MERN Stack Development - Full-stack event management system using the MERN stack, resulting in a 40% increase in event registration efficiency. Integrated real-time communication features with Socket.io.",
      technologies: ["MERN Stack", "Socket.io", "Handlebars.js"],
      demoUrl: "https://github.com/Nayeem-stud/Event-Managment-System/blob/main/Project-Documentation.pdf",
      codeUrl: "https://github.com/Nayeem-stud/Event-Managment-System"
    },
    {
      title: "Movie Search",
      description: "Full Stack Development - A movie search website for exploring films, ratings, and reviews. Interactive platform for entertainment discovery with real-time API interaction.",
      technologies: ["React", "API Integration", "CSS"],
      demoUrl: "https://movie-search-information.netlify.app/", 
      codeUrl: "https://github.com/Nayeem-stud/Movie-Search"
    }
  ];

  const webExperience = [
    {
      title: "Web Full Stack Developer",
      company: "Edu Skills Academy | MERN Stack",
      duration: "July 2024 - September 2024", 
      description: "Full stack web development using MERN stack for dynamic applications. Virtual Internship by AICTE through Edu Skills Academy with hands-on project experience.",
      proofUrl: "https://drive.google.com/file/d/1_TuTv85MkBwJOQYGAoAH2vkCloIGL-5z/view?usp=sharing"
    }
  ];

  const certifications = [
    {
      title: "The Full Stack",
      provider: "Meta",
      duration: "2024",
      certificateUrl: "https://www.coursera.org/account/accomplishments/verify/PUUNHG48N5LE"
    }
  ];

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <SpotifyLayout>
      <div className="min-h-screen p-6">
        {/* Hero Section */}
        <div className="flex items-center gap-6 mb-8">
          <img 
            src={webDevAvatar} 
            alt="Web Developer" 
            className="w-32 h-32 rounded-full object-cover shadow-2xl"
          />
          <div>
            <h1 className="text-5xl font-bold text-white mb-2">Full-Stack Web Developer</h1>
            <p className="text-xl text-muted-foreground mb-4">Creating interactive web experiences</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                2+ Years Project Experience
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                Guntur, Andhra Pradesh, India
              </span>
            </div>
          </div>
        </div>

        {/* About Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">About Web Development</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Passionate full-stack web developer specializing in modern JavaScript frameworks and technologies. 
              Experienced in building responsive, user-friendly web applications from conception to deployment. 
              Strong focus on performance optimization, user experience, and scalable architecture using the MERN stack.
            </p>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Web Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {webSkills.map((skill, index) => (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 ${skill.color} rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm`}>
                    <Globe className="w-8 h-8" />
                  </div>
                  <h3 className="font-medium text-sm">{skill.name}</h3>
                  <Badge variant="secondary" className="text-xs mt-1">{skill.level}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Projects Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Featured Web Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {webProjects.map((project, index) => (
                <div key={index} className="p-6 rounded-lg bg-spotify-hover/20 hover:bg-spotify-hover/30 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openLink(project.demoUrl)}
                        className="text-primary hover:text-primary/80"
                      >
                        <Globe className="w-4 h-4 mr-1" />
                        Demo
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openLink(project.codeUrl)}
                        className="text-primary hover:text-primary/80"
                      >
                        <Code className="w-4 h-4 mr-1" />
                        Code
                      </Button>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Experience Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Web Development Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {webExperience.map((exp, index) => (
                <div key={index} className="border-l-2 border-primary/30 pl-6 relative">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.duration}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openLink(exp.proofUrl)}
                      className="text-primary hover:text-primary/80"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-muted-foreground">{exp.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Certifications Section */}
        <Card className="bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Web Development Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-spotify-hover/20">
                  <div className="flex items-center gap-3">
                    <Award className="w-6 h-6 text-primary" />
                    <div>
                      <h3 className="font-semibold text-white">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">{cert.provider} • {cert.duration}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openLink(cert.certificateUrl)}
                    className="text-primary hover:text-primary/80"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </SpotifyLayout>
  );
};

export default WebDeveloper;
