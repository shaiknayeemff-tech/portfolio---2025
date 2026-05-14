import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LayoutGrid } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function QuickActionsSheet() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const goHomeAndScroll = (sectionId: string) => {
    const doScroll = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setOpen(false);
      }
    };

    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(doScroll, 150);
    } else {
      doScroll();
    }
  };

  const goTo = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button 
          className="p-2 hover:bg-spotify-gray-dark/50 rounded-md transition-colors"
          aria-label="Quick Actions"
        >
          <LayoutGrid className="w-5 h-5 text-spotify-gray hover:text-spotify-white" />
        </button>
      </SheetTrigger>
      <SheetContent 
        side="left" 
        className="w-[380px] bg-spotify-gray-dark border-r border-spotify-gray-dark"
      >
        <SheetHeader>
          <SheetTitle className="text-base font-semibold text-spotify-white">
            Quick Actions
          </SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-3">
          <button 
            onClick={() => goHomeAndScroll('popular-tracks')}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green transition-colors">
              View Projects
            </div>
            <div className="text-xs text-spotify-gray mt-1">Latest work</div>
          </button>
          
          <button 
            onClick={() => goHomeAndScroll('skills')}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green transition-colors">
              Skills
            </div>
            <div className="text-xs text-spotify-gray mt-1">Tech stack</div>
          </button>
          
          <button 
            onClick={() => goHomeAndScroll('albums')}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green transition-colors">
              Experience & Internships
            </div>
            <div className="text-xs text-spotify-gray mt-1">Work history</div>
          </button>
          
          <button 
            onClick={() => goHomeAndScroll('contact')}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green transition-colors">
              Contact
            </div>
            <div className="text-xs text-spotify-gray mt-1">Get in touch</div>
          </button>

          {/* Role Pages */}
          <button 
            onClick={() => goTo('/software-developer')}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green transition-colors">
              Software Developer
            </div>
            <div className="text-xs text-spotify-gray mt-1">Software Solutions Engineer</div>
          </button>

          <button 
            onClick={() => goTo('/web-developer')}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green transition-colors">
              Full-Stack Web Developer
            </div>
            <div className="text-xs text-spotify-gray mt-1">MERN stack expert</div>
          </button>

          <button 
            onClick={() => goTo('/ai-ml-engineer')}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green transition-colors">
              AI/ML Engineer
            </div>
            <div className="text-xs text-spotify-gray mt-1">Machine learning</div>
          </button>

          <button 
            onClick={() => goTo('/data-scientist')}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green transition-colors">
              Associate Data Scientist
            </div>
            <div className="text-xs text-spotify-gray mt-1">Data insights</div>
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
