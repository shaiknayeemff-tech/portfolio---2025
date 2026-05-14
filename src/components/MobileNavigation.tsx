import { Menu, X, Home, User, Briefcase, Mail } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import profilePhoto from "@/assets/profile-photo.png";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { icon: Home, label: "Home", route: "/", id: "home" },
    { icon: User, label: "Software Developer", route: "/software-developer", id: "software" },
    { icon: Briefcase, label: "Web Developer", route: "/web-developer", id: "web" },
    { icon: User, label: "AI/ML Engineer", route: "/ai-ml-engineer", id: "ai" },
    { icon: User, label: "Data Scientist", route: "/data-scientist", id: "data" },
  ];

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleNavigation = (route: string) => {
    setIsOpen(false);
    if (route === location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(route);
    }
  };

  return (
    <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="flex items-center justify-between p-4">
        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <img 
              src={profilePhoto} 
              alt="Nayeem" 
              className="w-full h-full object-cover object-center"
            />
          </div>
          <span className="font-semibold text-sm">Nayeem</span>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="p-2">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 bg-background border-l border-border">
            <div className="flex flex-col space-y-6 mt-8">
              {/* Profile Section */}
              <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img 
                    src={profilePhoto} 
                    alt="Nayeem" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div>
                  <h3 className="font-semibold">Shaik Abdul Nayeem</h3>
                  <p className="text-sm text-muted-foreground">Developer</p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {navigationItems.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className={`w-full justify-start gap-3 h-12 text-left transition-all duration-200 ${
                      location.pathname === item.route ? 'bg-accent text-accent-foreground' : ''
                    }`}
                    onClick={() => handleNavigation(item.route)}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Button>
                ))}
              </nav>

              {/* Quick Actions */}
              <div className="space-y-2">
                <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Quick Actions</h4>
                <div className="space-y-1">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-10 text-sm transition-all duration-200"
                    onClick={() => scrollToSection('projects')}
                  >
                    Projects
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-10 text-sm transition-all duration-200"
                    onClick={() => scrollToSection('skills')}
                  >
                    Skills
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-10 text-sm transition-all duration-200"
                    onClick={() => scrollToSection('experience')}
                  >
                    Experience
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-10 text-sm transition-all duration-200"
                    onClick={() => scrollToSection('contact')}
                  >
                    Contact
                  </Button>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-auto pt-6 border-t border-border">
                <Button 
                  className="w-full" 
                  onClick={() => window.open('https://drive.google.com/file/d/1f-YTV6HL9J5OAPB1M8ZazZXehHwtGmaY/view', '_blank')}
                >
                  Download Resume
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}