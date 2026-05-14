import { SpotifyLayout } from "@/components/SpotifyLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, MapPin, Award, Brain, Code, GraduationCap } from "lucide-react";
import aiMlAvatar from "@/assets/ai-ml-avatar.jpg";

const AIMMLEngineer = () => {
  const aiProjects = [
    {
      title: "Yoga Pose Detection System",
      description: "AI-Driven Insights - Yoga pose classification system using deep learning models like VGG16, DenseNet, and MobileNet, achieving high real-time accuracy through model optimization techniques. Resulting in a 95% accuracy rate in Classification detection.",
      technologies: ["Python", "Django", "Deep Learning", "AWS"],
      demoUrl: "https://github.com/Nayeem-stud/Project_yoga/blob/main/Project%20Documentation/Project%20Documentation.pdf",
      codeUrl: "https://github.com/Nayeem-stud/Project_yoga"
    },
    {
      title: "Face Emotion Detection",
      description: "AI & Machine Learning - Unlock the power of AI with our face emotion detection technology, providing real-time insights into human emotions from photos for enhanced understanding and engagement. Artificial Intelligence Model for real-time emotion detection through images.",
      technologies: ["AI", "ML", "MERN Stack", "VITE"],
      demoUrl: "https://face-emotion.netlify.app/",
      codeUrl: "https://github.com/Nayeem-stud/face-detection-emotion"
    },
    {
      title: "Doctor Appointment System",
      description: "Full Stack Development Using AI - Integrated AI features for smart appointment scheduling and patient management system with intelligent recommendations.",
      technologies: ["AI", "React", "Node.js", "Python"],
      demoUrl: "https://chrono-med-appointments.lovable.app/",
      codeUrl: "https://github.com/Nayeem-stud/chrono-med-appointments"
    }
  ];

  const certifications = [
    {
      title: "Prompt Design Skill Badge",
      provider: "Google Cloud",
      duration: "2024",
      certificateUrl: "https://www.credly.com/badges/36de5d9d-9460-4aeb-8465-ca55f643bd4f/public_url"
    },
    {
      title: "IT Automation with Python",
      provider: "Google",
      duration: "2024", 
      certificateUrl: "https://www.credly.com/badges/96265b5f-64e8-4ae8-9b4e-4f17c2f98011/public_url"
    }
  ];

  const education = {
    degree: "B.tech in Computer Science Engineering (Artificial Intelligence and Machine Learning)",
    institution: "Vasireddy Venkatadri Institute of Technology",
    duration: "Aug 2022 - Apr 2025",
    cgpa: "8.02 / 10",
    location: "Guntur, Andhra Pradesh, India"
  };

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <SpotifyLayout>
      <div className="min-h-screen p-6">
        {/* Hero Section */}
        <div className="flex items-center gap-6 mb-8">
          <img 
            src={aiMlAvatar} 
            alt="AI/ML Engineer" 
            className="w-32 h-32 rounded-full object-cover shadow-2xl"
          />
          <div>
            <h1 className="text-5xl font-bold text-white mb-2">AI/ML Engineer</h1>
            <p className="text-xl text-muted-foreground mb-4">Transforming data into intelligent solutions</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                2+ Years Academic Experience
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
            <CardTitle className="text-2xl text-primary">About AI/ML Engineering</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Passionate AI/ML Engineer specializing in deep learning, computer vision, and intelligent system design. 
              Experienced in building end-to-end machine learning pipelines, from data preprocessing to model deployment. 
              Strong focus on creating AI solutions that solve real-world problems with measurable impact and high accuracy.
            </p>
          </CardContent>
        </Card>

        {/* Education Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">AI/ML Education</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-4 p-4 rounded-lg bg-spotify-hover/20">
              <GraduationCap className="w-8 h-8 text-primary mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">{education.degree}</h3>
                <p className="text-primary font-medium mb-1">{education.institution}</p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                  <span>{education.duration}</span>
                  <span className="hidden sm:block">•</span>
                  <span>CGPA: {education.cgpa}</span>
                  <span className="hidden sm:block">•</span>
                  <span>{education.location}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI/ML Projects Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">AI/ML Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {aiProjects.map((project, index) => (
                <div key={index} className="p-6 rounded-lg bg-spotify-hover/20 hover:bg-spotify-hover/30 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <Brain className="w-6 h-6 text-primary" />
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

        {/* Certifications Section */}
        <Card className="bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">AI/ML Certifications</CardTitle>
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

export default AIMMLEngineer;
