import { ChevronLeft, ChevronRight, Search, Bell, Home } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TopNavigation() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Enhanced search functionality - searches through all content
      const searchLower = searchQuery.toLowerCase();
      
      // Search through all text content on the page
      const allText = document.body.innerText.toLowerCase();
      
      // Specific section keywords
      if (searchLower.includes('project') || searchLower.includes('yoga') || searchLower.includes('doctor') || searchLower.includes('movie')) {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      } else if (searchLower.includes('skill') || searchLower.includes('python') || searchLower.includes('javascript') || searchLower.includes('mern') || searchLower.includes('react')) {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
      } else if (searchLower.includes('experience') || searchLower.includes('work') || searchLower.includes('internship') || searchLower.includes('salesforce') || searchLower.includes('juniper') || searchLower.includes('palo alto')) {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
      } else if (searchLower.includes('education') || searchLower.includes('study') || searchLower.includes('college') || searchLower.includes('degree') || searchLower.includes('vasireddy')) {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
      } else if (searchLower.includes('contact') || searchLower.includes('email') || searchLower.includes('phone')) {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      } else if (searchLower.includes('certificate') || searchLower.includes('google') || searchLower.includes('ibm') || searchLower.includes('meta')) {
        // Find and scroll to certificates section
        const certificateElements = document.querySelectorAll('*');
        for (let element of certificateElements) {
          if (element.textContent?.toLowerCase().includes('certificate') && element.textContent?.toLowerCase().includes(searchLower)) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
          }
        }
      } else {
        // General text search - find and highlight matches
        const walker = document.createTreeWalker(
          document.body,
          NodeFilter.SHOW_TEXT,
          null
        );
        
        let node;
        while (node = walker.nextNode()) {
          if (node.textContent?.toLowerCase().includes(searchLower)) {
            const element = node.parentElement;
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'center' });
              return;
            }
          }
        }
        
        // Fallback to about section
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const goBack = () => {
    window.history.back();
  };

  const goForward = () => {
    window.history.forward();
  };

  const goHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showNotifications = () => {
    alert('No new notifications');
  };

  return (
    <header className="bg-background border-b border-sidebar-border px-6 py-3 flex items-center justify-between ml-16">
      <div className="flex items-center gap-4">        
        {/* Navigation buttons */}
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon"
            className="rounded-full bg-spotify-darker text-muted-foreground hover:text-foreground"
            onClick={goBack}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            className="rounded-full bg-spotify-darker text-muted-foreground hover:text-foreground"
            onClick={goForward}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            className="rounded-full bg-spotify-darker text-muted-foreground hover:text-foreground"
            onClick={goHome}
          >
            <Home className="h-4 w-4" />
          </Button>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="relative w-96 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects, skills, experience..." 
            className="pl-10 bg-spotify-darker border-0 rounded-full text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-primary"
          />
        </form>
      </div>

      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-muted-foreground hover:text-foreground"
          onClick={showNotifications}
        >
          <Bell className="h-5 w-5" />
        </Button>
        
        {/* Profile */}
        <Button
          variant="ghost"
          className="flex items-center gap-3 hover:bg-spotify-hover transition-all duration-200"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center">
            <img 
              src="/src/assets/profile-photo.png" 
              alt="Nayeem Profile" 
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                const fallback = target.nextElementSibling as HTMLElement;
                target.style.display = 'none';
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div className="w-8 h-8 bg-primary rounded-full items-center justify-center hidden">
              <span className="text-primary-foreground font-bold text-sm">N</span>
            </div>
          </div>
          <span className="text-sm font-medium">Nayeem</span>
        </Button>
      </div>
    </header>
  );
}