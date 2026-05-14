import { Play, Calendar, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Experience {
  id: number;
  position: string;
  company: string;
  duration: string;
  description: string;
  type: string;
  proofUrl?: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    position: "Salesforce Developer",
    company: "Smart Internz",
    duration: "Nov 2023 - Jan 2024",
    description: "Developed custom Salesforce applications using Apex and Lightning components, improving workflow automation by 50%",
    type: "Internship",
    proofUrl: "https://smartinternz.com/internships/salesforce_certificates/b2f175e557a44efe90183d112775eb39"
  },
  {
    id: 2,
    position: "Web Full Stack Developer", 
    company: "Edu Skills Academy",
    duration: "Jul 2024 - Sep 2024",
    description: "Full stack web development using MERN stack for dynamic applications through AICTE program",
    type: "Virtual Internship",
    proofUrl: "https://drive.google.com/file/d/1_TuTv85MkBwJOQYGAoAH2vkCloIGL-5z/view"
  },
  {
    id: 3,
    position: "Data Science Intern",
    company: "Cognifyz Technologies", 
    duration: "Jun 2024 - Jul 2024",
    description: "Data cleaning and analysis of large datasets with 1 million records, developed predictive models",
    type: "Internship",
    proofUrl: "https://drive.google.com/file/d/183uMEf_J-QuIOWPsjuiqmu_lAackeXsE/view"
  },
  {
    id: 4,
    position: "Networking Intern",
    company: "Juniper Networks",
    duration: "Jan 2024 - Mar 2024", 
    description: "Hands-on experience with networking fundamentals, protocols, and automation tools through AICTE",
    type: "Internship",
    proofUrl: "https://drive.google.com/file/d/1ZjCXji6ctzZerCh0_V2qIAZuART2xLDz/view"
  },
  {
    id: 5,
    position: "Cybersecurity Intern",
    company: "Palo Alto Networks",
    duration: "Dec 2022 - Feb 2023",
    description: "Focused on protecting systems through vulnerability assessment and security protocols",
    type: "Internship",
    proofUrl: "https://drive.google.com/file/d/1aycktTyGKRksBBxxmHiDq2MJrdYyFgCn/view"
  }
];

export function ExperienceSection() {
  const openLink = (url: string) => {
    if (url === "#") return;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="experience" className="px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-foreground">Albums</h2>
        <Button variant="link" className="text-muted-foreground hover:text-foreground">
          Show discography
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {experiences.map((exp) => (
          <Card 
            key={exp.id}
            className="group bg-spotify-card hover:bg-spotify-hover border-0 rounded-lg p-4 transition-all duration-300 hover:shadow-lg cursor-pointer"
          >
            {/* Album Cover */}
            <div className="relative mb-4">
              <div className="w-full aspect-square bg-gradient-to-br from-primary/80 to-primary/40 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary-foreground">
                  {exp.company.split(' ').map(word => word[0]).join('').substring(0, 2)}
                </span>
              </div>
              
              {/* Play Button Overlay */}
              <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                <Button variant="play" size="icon" className="shadow-xl">
                  <Play className="h-5 w-5 fill-current" />
                </Button>
              </div>
            </div>

            {/* Album Info */}
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground truncate group-hover:text-primary">
                {exp.position}
              </h3>
              <p className="text-sm text-muted-foreground truncate">
                {exp.company}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{exp.duration}</span>
              </div>
              
              {/* Type Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                  {exp.type}
                </span>
                {exp.proofUrl && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      openLink(exp.proofUrl!);
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                )}
              </div>
              
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {exp.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
