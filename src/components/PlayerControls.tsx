import { Mail, Github, Linkedin, ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.png";

export function PlayerControls() {
  const openLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-sidebar border-t border-sidebar-border px-4 md:px-6 py-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Current "Track" Info */}
        <div className="flex items-center gap-4 flex-1">
          <div className="w-14 h-14 rounded-lg overflow-hidden flex items-center justify-center">
          <img 
              src={profilePhoto} 
              alt="Nayeem Profile" 
              className="w-full h-full object-cover object-center transition-transform duration-200 hover:scale-105"
            />
          </div>
          <div className="min-w-0 text-center md:text-left">
            <h4 className="text-foreground font-semibold text-sm truncate">Shaik Abdul Nayeem</h4>
            <p className="text-muted-foreground text-xs truncate">Software Engineer & Full Stack Developer</p>
          </div>
        </div>

        {/* Center Controls */}
        <div className="flex flex-wrap items-center gap-2 md:gap-4 flex-1 justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openLink('mailto:shaikabdul3133@gmail.com')}
            className="text-muted-foreground hover:text-foreground transition-all duration-200"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline ml-1">Email</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openLink('https://linkedin.com/in/nayeem1403')}
            className="text-muted-foreground hover:text-foreground transition-all duration-200"
          >
            <Linkedin className="h-4 w-4" />
            <span className="hidden sm:inline ml-1">LinkedIn</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openLink('https://github.com/Nayeem-stud')}
            className="text-muted-foreground hover:text-foreground transition-all duration-200"
          >
            <Github className="h-4 w-4" />
            <span className="hidden sm:inline ml-1">GitHub</span>
          </Button>
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2 flex-1 justify-center md:justify-end">
          <Button 
            variant="spotify" 
            size="sm"
            onClick={() => window.open('https://drive.google.com/file/d/1f-YTV6HL9J5OAPB1M8ZazZXehHwtGmaY/view', '_blank')}
            className="transition-all duration-300 hover:scale-105"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline ml-1">Download Resume</span>
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="transition-all duration-300 hover:scale-105"
          >
            <ExternalLink className="h-4 w-4" />
            <span className="hidden sm:inline ml-1">Hire Me</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
