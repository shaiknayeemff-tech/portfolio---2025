import { SpotifyLayout } from "@/components/SpotifyLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, MapPin, Award } from "lucide-react";
import softwareDevAvatar from "@/assets/software-dev-avatar.jpg";

const SoftwareDeveloper = () => {
  const softwareSkills = [
    { name: "Python", level: "Proficient", color: "bg-blue-500" },
    { name: "Data Structures & Algorithms", level: "Developing", color: "bg-green-500" },
    { name: "C++ & Java", level: "Developing", color: "bg-purple-500" },
    { name: "Salesforce", level: "Developing", color: "bg-orange-500" }
  ];

  const softwareExperience = [
    {
      title: "Salesforce Developer",
      company: "Smart Internz",
      duration: "November 2023 - January 2024",
      description: "Developed custom Salesforce applications using Apex and Lightning components, improving workflow automation by 50% and reducing development time. Integrated Salesforce with third-party systems for cost-effective data management and administrative ease.",
      proofUrl: "https://smartinternz.com/internships/salesforce_certificates/b2f175e557a44efe90183d112775eb39"
    },
    {
      title: "Networking Intern", 
      company: "Juniper Networks",
      duration: "January 2024 - March 2024",
      description: "Gained hands-on experience in networking fundamentals and Juniper technologies during the internship. Worked with AICTE on networking protocols, network automation tools, routers and switches.",
      proofUrl: "https://drive.google.com/file/d/1ZjCXji6ctzZerCh0_V2qIAZuART2xLDz/view"
    },
    {
      title: "Cybersecurity Intern",
      company: "Palo Alto Networks", 
      duration: "December 2022 - February 2023",
      description: "Cybersecurity internship focused on protecting systems from threats through vulnerability assessment. Worked with AICTE on Linux OS, Security Protocols, and Encryption techniques for network security and threat mitigation.",
      proofUrl: "https://drive.google.com/file/d/1aycktTyGKRksBBxxmHiDq2MJrdYyFgCn/view"
    }
  ];

  const certifications = [
    {
      title: "Certified Associate Cloud Engineer",
      provider: "Google Cloud",
      duration: "2024 - 2027",
      certificateUrl: "https://drive.google.com/file/d/1fCICRxw_0vukK6Rq5ZH8jlascB6vOF1v/view"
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
            src={softwareDevAvatar} 
            alt="Software Developer" 
            className="w-32 h-32 rounded-full object-cover shadow-2xl"
          />
          <div>
            <h1 className="text-5xl font-bold text-white mb-2">Software Developer</h1>
            <p className="text-xl text-muted-foreground mb-4">Building robust applications with clean code</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Computer Science Graduate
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
            <CardTitle className="text-2xl text-primary">About Software Development</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Passionate about creating efficient, scalable software solutions. Experienced in system architecture, 
              backend development, and cloud technologies. Strong focus on code quality, security, and performance optimization.
              Always eager to learn new technologies and implement best practices in software engineering.
            </p>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-spotify-hover">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Technical Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {softwareSkills.map((skill, index) => (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 ${skill.color} rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm`}>
                    {skill.name.charAt(0)}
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
            <CardTitle className="text-2xl text-primary">Professional Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {softwareExperience.map((exp, index) => (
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
            <CardTitle className="text-2xl text-primary">Certifications</CardTitle>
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

export default SoftwareDeveloper;
