import { SpotifyLayout } from "@/components/SpotifyLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, MapPin, Award, BarChart3, Database, TrendingUp } from "lucide-react";
import dataScientistAvatar from "@/assets/data-scientist-avatar.jpg";

const DataScientist = () => {
  const dataProjects = [
    {
      title: "To-Do App",
      description: "Full Stack Development - A task management app for organizing, editing, and tracking tasks. Simple and intuitive user interface with full CRUD operations support. Efficient task management with real-time updates and intuitive design.",
      technologies: ["MERN Stack", "CRUD Operations", "Real Time"],
      demoUrl: "https://github.com/Nayeem-stud/To-Do-List/blob/main/Project%20Documentation.pdf",
      codeUrl: "https://github.com/Nayeem-stud/To-Do-List"
    },
    {
      title: "Inventory Management with R",
      description: "Data Management - This R script provides a simple command-line interface to manage an e-commerce inventory. It allows users to add products, update product quantities, delete products, and generate inventory reports. Comprehensive inventory management system with reporting capabilities.",
      technologies: ["Kaggle Dataset", "Data Management", "R Programming"],
      demoUrl: "https://github.com/Nayeem-stud/Inventry-Managment-R/blob/main/Project%20Documentation.pdf",
      codeUrl: "https://github.com/Nayeem-stud/Inventry-Managment-R"
    },
    {
      title: "College Event Management System",
      description: "MERN Stack Development - Full-stack event management system using the MERN stack, resulting in a 40% increase in event registration efficiency. Integrated real-time communication features with Socket.io.",
      technologies: ["MERN Stack", "Data Analytics", "Socket.io"],
      demoUrl: "https://github.com/Nayeem-stud/Event-Managment-System/blob/main/Project-Documentation.pdf",
      codeUrl: "https://github.com/Nayeem-stud/Event-Managment-System"
    }
  ];

  const dataExperience = [
    {
      title: "Data Science Intern",
      company: "Cognifyz Technologies",
      duration: "June 2024 - July 2024",
      description: "Completed a One-month internship focused on data cleaning and analysis of large datasets containing 1 million records. Developed predictive models that enhanced decision-making capabilities by 22%, optimizing resource allocation while reducing costs.",
      proofUrl: "https://drive.google.com/file/d/183uMEf_J-QuIOWPsjuiqmu_lAackeXsE/view?usp=sharing"
    }
  ];

  const certifications = [
    {
      title: "Data Science Professional",
      provider: "IBM",
      duration: "2024",
      certificateUrl: "https://credentials.edx.org/credentials/47591c51c493449e96bd7c9ac148aae4/"
    },
    {
      title: "Data Analytics",
      provider: "Google",
      duration: "2024",
      certificateUrl: "https://www.credly.com/badges/1107a276-7ed4-4275-bdde-95ab5c199ec8/public_url"
    }
  ];

  const dataSkills = [
    { name: "Data Handling & Manipulation", level: "Advanced", color: "bg-blue-500" },
    { name: "Data Visualization", level: "Advanced", color: "bg-green-500" },
    { name: "SQL with Python", level: "Proficient", color: "bg-purple-500" },
    { name: "Statistical Analysis", level: "Proficient", color: "bg-orange-500" }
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
            src={dataScientistAvatar} 
            alt="Data Scientist" 
            className="w-32 h-32 rounded-full object-cover shadow-2xl"
          />
          <div>
            <h1 className="text-5xl font-bold text-white mb-2">Associate Data Scientist</h1>
            <p className="text-xl text-muted-foreground mb-4">Turning data into actionable insights</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                1+ Year Applied Learning
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                Andhra Pradesh, India
              </span>
            </div>
          </div>
        </div>

        {/* About Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">About Data Science</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Passionate Associate Data Scientist with expertise in data analysis, predictive modeling, and statistical analysis. 
              Experienced in handling large datasets, creating meaningful visualizations, and developing models that drive business decisions. 
              Strong focus on data-driven insights, performance optimization, and translating complex data into actionable strategies.
            </p>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Data Science Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {dataSkills.map((skill, index) => (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 ${skill.color} rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm`}>
                    <BarChart3 className="w-8 h-8" />
                  </div>
                  <h3 className="font-medium text-sm">{skill.name}</h3>
                  <Badge variant="secondary" className="text-xs mt-1">{skill.level}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Experience Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Data Science Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {dataExperience.map((exp, index) => (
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
                  <div className="mt-3 flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-primary">
                      <TrendingUp className="w-4 h-4" />
                      22% Decision Enhancement
                    </span>
                    <span className="flex items-center gap-1 text-primary">
                      <Database className="w-4 h-4" />
                      1M+ Records Processed
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Projects Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Data Science Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {dataProjects.map((project, index) => (
                <div key={index} className="p-6 rounded-lg bg-spotify-hover/20 hover:bg-spotify-hover/30 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <BarChart3 className="w-6 h-6 text-primary" />
                      <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openLink(project.demoUrl)}
                        className="text-primary hover:text-primary/80"
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openLink(project.codeUrl)}
                        className="text-primary hover:text-primary/80"
                      >
                        <Database className="w-4 h-4 mr-1" />
                        Data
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

        {/* Certifications Section */}
        <Card className="bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Data Science Certifications</CardTitle>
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

export default DataScientist;
