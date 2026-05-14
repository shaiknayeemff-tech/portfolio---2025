import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Education {
  id: number;
  degree: string;
  institution: string;
  duration: string;
  cgpa: string;
  location: string;
  type: "Bachelor" | "Diploma" | "Secondary";
  description?: string;
}

const educationData: Education[] = [
  {
    id: 1,
    degree: "B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)",
    institution: "Vasireddy Venkatadri Institute of Technology",
    duration: "Aug 2022 - Apr 2025",
    cgpa: "8.02 / 10",
    location: "Guntur, Andhra Pradesh",
    type: "Bachelor",
    description: "Specialized in Artificial Intelligence and Machine Learning with focus on practical applications"
  },
  {
    id: 2,
    degree: "Diploma in Electrical and Electronics Engineering",
    institution: "Government Polytechnic Kandukur",
    duration: "Jul 2019 - May 2022", 
    cgpa: "7.6 / 10",
    location: "Kandukur, Andhra Pradesh",
    type: "Diploma",
    description: "Foundation in Electrical and Electronics engineering principles"
  },
  {
    id: 3,
    degree: "Secondary School Education (10th Class)",
    institution: "Sri Vivekananda High School",
    duration: "Completed April 2019",
    cgpa: "9.3 / 10",
    location: "Singarayakonda, Andhra Pradesh", 
    type: "Secondary",
    description: "Strong academic foundation with excellent grades"
  }
];

const certifications = [
  { name: "Google Cloud Certified Associate Cloud Engineer", issuer: "Google Cloud", year: "2024", link: "https://drive.google.com/file/d/1fCICRxw_0vukK6Rq5ZH8jlascB6vOF1v/view" },
  { name: "Data Science Professional", issuer: "IBM", year: "2024", link: "https://credentials.edx.org/credentials/47591c51c493449e96bd7c9ac148aae4/" },
  { name: "IT Automation with Python", issuer: "Google", year: "2024", link: "https://www.credly.com/badges/96265b5f-64e8-4ae8-9b4e-4f17c2f98011/public_url" },
  { name: "Data Analytics", issuer: "Google", year: "2024", link: "https://www.credly.com/badges/1107a276-7ed4-4275-bdde-95ab5c199ec8/public_url" },
  { name: "The Full Stack", issuer: "Meta", year: "2024", link: "https://www.coursera.org/account/accomplishments/verify/PUUNHG48N5LE" },
  { name: "Prompt Design Skill Badge", issuer: "Google Cloud", year: "2024", link: "https://www.credly.com/badges/36de5d9d-9460-4aeb-8465-ca55f643bd4f/public_url" }
];

const getTypeColor = (type: string) => {
  switch (type) {
    case "Bachelor": return "bg-primary text-primary-foreground";
    case "Diploma": return "bg-blue-500/20 text-blue-400";
    case "Secondary": return "bg-green-500/20 text-green-400";
    default: return "bg-gray-500/20 text-gray-400";
  }
};

export function EducationSection() {
  return (
    <section id="education" className="px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-foreground">Recently Played</h2>
        <p className="text-muted-foreground">Academic journey & achievements</p>
      </div>

      {/* Education Timeline */}
      <div className="space-y-6 mb-12">
        {educationData.map((edu, index) => (
          <Card 
            key={edu.id}
            className="group bg-spotify-card border-0 rounded-lg p-6 hover:bg-spotify-hover transition-all duration-300 cursor-pointer"
          >
            <div className="flex flex-col sm:flex-row items-start gap-4">
              {/* Timeline indicator */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-gradient-hero rounded-full flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                {index < educationData.length - 1 && (
                  <div className="w-0.5 h-16 bg-gradient-to-b from-primary to-transparent mt-2" />
                )}
              </div>

              {/* Education Details */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-base sm:text-lg break-words">
                      {edu.degree}
                    </h3>
                    <p className="text-muted-foreground text-sm">{edu.institution}</p>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={`${getTypeColor(edu.type)} border-0`}
                  >
                    {edu.type}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{edu.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="h-4 w-4" />
                    <span>CGPA: {edu.cgpa}</span>
                  </div>
                </div>

                {edu.description && (
                  <p className="text-sm text-muted-foreground">{edu.description}</p>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Certifications Grid */}
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-6">Editor's Pick</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <Card 
              key={index}
              className="group bg-spotify-card border-0 rounded-lg p-4 hover:bg-spotify-hover transition-all duration-300 cursor-pointer"
              onClick={() => window.open(cert.link, '_blank')}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/60 to-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors line-clamp-2">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                  <p className="text-xs text-primary">{cert.year}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
