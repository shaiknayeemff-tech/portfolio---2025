import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";

export function QuickActionsPanel() {
  const navigate = useNavigate();

  const goHomeAndScroll = (sectionId: string) => {
    const doScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(doScroll, 150);
    } else {
      doScroll();
    }
  };

  const goTo = (path: string) => {
    if (window.location.pathname !== path) navigate(path);
  };

  return (
    <aside
      className="hidden md:flex fixed left-16 top-65 bottom-0 z-40 w-[360px]"
      aria-label="Quick Actions Panel"
    >
      <div className="flex-1 bg-spotify-gray-dark/90 backdrop-blur border border-spotify-gray-dark border-l-0 rounded-l-none rounded-r-lg overflow-hidden shadow-lg">
        <div className="flex items-center justify-between px-4 py-3 border-b border-spotify-gray-dark/70">
          <h2 className="text-sm font-semibold text-spotify-white">Quick Actions</h2>
          <button
            aria-label="Close"
            className="p-1 rounded hover:bg-spotify-black/60 text-spotify-gray"
            onClick={() => {
              // collapse by sliding off-screen
              const aside = document.querySelector<HTMLDivElement>("aside[aria-label='Quick Actions Panel']");
              if (aside) aside.style.display = "none";
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 space-y-3 overflow-y-auto h-full">
          {/* Home page quick actions */}
          <button
            onClick={() => goHomeAndScroll("popular-tracks")}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green">View Projects</div>
            <div className="text-xs text-spotify-gray mt-1">Latest work</div>
          </button>

          <button
            onClick={() => goHomeAndScroll("skills")}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green">Skills</div>
            <div className="text-xs text-spotify-gray mt-1">Tech stack</div>
          </button>

          <button
            onClick={() => goHomeAndScroll("albums")}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green">Experience & Internships</div>
            <div className="text-xs text-spotify-gray mt-1">Work history</div>
          </button>

          <button
            onClick={() => goHomeAndScroll("contact")}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green">Contact</div>
            <div className="text-xs text-spotify-gray mt-1">Get in touch</div>
          </button>

          {/* Role pages */}
          <button
            onClick={() => goTo("/software-developer")}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green">Software Developer</div>
            <div className="text-xs text-spotify-gray mt-1">Software Solutions Engineer</div>
          </button>

          <button
            onClick={() => goTo("/web-developer")}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green">Full-Stack Web Developer</div>
            <div className="text-xs text-spotify-gray mt-1">MERN stack expert</div>
          </button>

          <button
            onClick={() => goTo("/ai-ml-engineer")}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green">AI/ML Engineer</div>
            <div className="text-xs text-spotify-gray mt-1">Machine learning</div>
          </button>

          <button
            onClick={() => goTo("/data-scientist")}
            className="w-full p-4 text-left rounded-md bg-spotify-black/40 hover:bg-spotify-black/60 transition-colors group border border-spotify-gray-dark/60"
          >
            <div className="text-sm font-medium text-spotify-white group-hover:text-spotify-green">Associate Data Scientist</div>
            <div className="text-xs text-spotify-gray mt-1">Data insights</div>
          </button>
        </div>
      </div>
    </aside>
  );
}
