import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Award, Play } from "lucide-react";
import salesforceImage from "@/assets/salesforce-internship.webp";
import cybersecurityImage from "@/assets/cybersecurity.jpg";
import datascienceImage from "@/assets/data-science.jpg";
import electricalImage from "@/assets/electrical.jpg";
import mernImage from "@/assets/mern.jpg";
import networkImage from "@/assets/network.webp";
import { useState } from "react";

const albums = [
  {
    id: 1,
    title: "Electrical Intern",
    subtitle: "Diploma Internship",
    duration: "January 2022 - June 2022",
    description: "Assembling and Testing of Electrical Low Voltage Panels & Switchgear during diploma program.",
    skills: "Gained experience with AutoCAD, Control panels, and Switchgear systems.",
    company: "Industrial Training",
    type: "Experience",
    color: "bg-blue-500",
    image: electricalImage,
    certificateLink: "https://drive.google.com/file/d/18rX5V3lw4IgbQEFUROosz73q22rFFge8/view"
  },
  {
    id: 2,
    title: "Salesforce Developer",
    subtitle: "Smart Internz",
    duration: "Nov 2023 - Jan 2024",
    description: "Developed custom Salesforce applications using Apex and Lightning components, improving workflow automation by 50%",
    skills: "Apex, Lightning Components, Workflow Automation, CRM Development",
    company: "Smart Internz",
    type: "Internship",
    color: "bg-purple-500",
    image: salesforceImage,
    certificateLink: "https://smartinternz.com/internships/salesforce_certificates/b2f175e557a44efe90183d112775eb39"
  },
  {
    id: 3,
    title: "Web Full Stack Developer", 
    subtitle: "Edu Skills Academy",
    duration: "Jul 2024 - Sep 2024",
    description: "Full stack web development using MERN stack for dynamic applications through AICTE program",
    skills: "MERN Stack, Dynamic Applications, Full Stack Architecture",
    company: "Edu Skills Academy",
    type: "Virtual Internship",
    color: "bg-green-500",
    image: mernImage,
    certificateLink: "https://drive.google.com/file/d/1_TuTv85MkBwJOQYGAoAH2vkCloIGL-5z/view"
  },
  {
    id: 4,
    title: "Data Science Intern",
    subtitle: "Cognifyz Technologies", 
    duration: "Jun 2024 - Jul 2024",
    description: "Data cleaning and analysis of large datasets with 1 million records, developed predictive models",
    skills: "Data Analysis, Predictive Modeling, Large Dataset Processing",
    company: "Cognifyz Technologies",
    type: "Internship",
    color: "bg-orange-500",
    image: datascienceImage,
    certificateLink: "https://drive.google.com/file/d/183uMEf_J-QuIOWPsjuiqmu_lAackeXsE/view"
  },
  {
    id: 5,
    title: "Networking Intern",
    subtitle: "Juniper Networks",
    duration: "Jan 2024 - Mar 2024", 
    description: "Hands-on experience with networking fundamentals, protocols, and automation tools through AICTE",
    skills: "Networking Protocols, Automation Tools, Network Infrastructure",
    company: "Juniper Networks",
    type: "Internship",
    color: "bg-red-500",
    image: networkImage,
    certificateLink: "https://drive.google.com/file/d/1ZjCXji6ctzZerCh0_V2qIAZuART2xLDz/view"
  },
  {
    id: 6,
    title: "Cybersecurity Intern",
    subtitle: "Palo Alto Networks",
    duration: "Dec 2022 - Feb 2023",
    description: "Focused on protecting systems through vulnerability assessment and security protocols",
    skills: "Vulnerability Assessment, Security Protocols, System Protection",
    company: "Palo Alto Networks",
    type: "Internship",
    color: "bg-teal-500",
    image: cybersecurityImage,
    certificateLink: "https://drive.google.com/file/d/1aycktTyGKRksBBxxmHiDq2MJrdYyFgCn/view"
  }
];

export function AlbumsSection() {
  const [showAllClicked, setShowAllClicked] = useState(false);

  const handleShowAllClick = () => {
    setShowAllClicked(true);
  };

  return (
    <section id="albums" className="px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-spotify-white">Albums</h2>
        <button 
          onClick={handleShowAllClick}
          className="text-spotify-gray hover:text-spotify-white text-sm font-medium"
        >
          {showAllClicked ? "Already Displayed !" : "Show all"}
        </button>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {albums.map((album) => (
          <div 
            key={album.id} 
            className="group cursor-pointer"
            onClick={() => window.open(album.certificateLink, '_blank')}
          >
            <div className="bg-spotify-card p-3 md:p-4 rounded-lg hover:bg-spotify-hover transition-colors duration-300 spotify-card-hover">
              {/* Album Cover */}
              <div className="aspect-square rounded-lg mb-3 md:mb-4 relative overflow-hidden shadow-lg">
                <img 
                  src={album.image} 
                  alt={album.title}
                  className="w-full h-full object-cover"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(album.certificateLink, '_blank');
                    }}
                    className="w-10 h-10 md:w-12 md:h-12 bg-spotify-green rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-xl"
                  >
                    <Play className="h-4 w-4 md:h-5 md:w-5 fill-spotify-black text-spotify-black ml-0.5" />
                  </button>
                </div>
              </div>
              
              {/* Album Info */}
              <div>
                <h3 className="font-semibold text-spotify-white mb-1 truncate hover:underline">
                  {album.title}
                </h3>
                <p className="text-sm text-spotify-gray truncate group-hover:text-spotify-white transition-colors">
                  {album.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
