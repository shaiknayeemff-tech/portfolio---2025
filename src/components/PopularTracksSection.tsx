import { Play, Clock, ExternalLink, Github, FileText, MoreHorizontal, Heart } from "lucide-react";
import { useState } from "react";


const projects = [
  {
    id: 1,
    title: "Yoga Pose Detection System | AI-Driven Insights",
    artist: "AI & Deep Learning",
    description: "Yoga pose classification system using deep learning models like VGG16, DenseNet, and MobileNet, achieving high real-time.",
    duration: "5:45",
    technologies: ["Python", "Django", "Deep Learning", "AWS"],
    codeUrl: "https://github.com/Nayeem-stud/Project_yoga",
    docsUrl: "https://github.com/Nayeem-stud/Project_yoga/blob/main/Project%20Documentation/Project%20Documentation.pdf",
    liveUrl: "https://github.com/Nayeem-stud/Project_yoga"
  },
  {
    id: 2,
    title: "Doctor Appointment System",
    artist: "Full Stack Development Using AI",
    description: "A full-stack Doctor Appointment System using React.js, Node.js, and Express.js, enabling real-time appointment booking.",
    duration: "4:52",
    technologies: ["Loveable.AI", "Express", "React", "Node.js" , "Supabase"],
    codeUrl: "https://github.com/Nayeem-stud/chrono-med-appointments",
    docsUrl: "https://github.com/Nayeem-stud/chrono-med-appointments/blob/main/Project-Documentation.pdf",
    liveUrl: "https://chrono-med-appointments.lovable.app/"
  },
  {
    id: 3,
    title: "College Event Management System",
    artist: "MERN Stack Development",
    description: "Full-stack event management system using the MERN stack, resulting in a 40% increase in event registration efficiency.",
    duration: "5:23",
    technologies: ["MERN Stack", "Handlebars.js", "VVIT College" , "Render"],
    codeUrl: "https://github.com/Nayeem-stud/Event-Managment-System",
    docsUrl: "https://github.com/Nayeem-stud/Event-Managment-System/blob/main/Project-Documentation.pdf",
    liveUrl: "https://github.com/Nayeem-stud/Event-Managment-System"
  },
  {
    id: 4,
    title: "Face Emotion Detection",
    artist: "AI & Machine Learning",
    description: "Unlock the power of AI with our face emotion detection technology, providing real-time insights into human emotions.",
    duration: "4:47",
    technologies: ["AI", "ML", "MERN Stack", "VITE"],
    codeUrl: "https://github.com/Nayeem-stud/face-detection-emotion",
    docsUrl: "https://github.com/Nayeem-stud/face-detection-emotion/blob/main/Project%20Documentation.pdf",
    liveUrl: "https://face-emotion.netlify.app/"
  },
  {
    id: 5,
    title: "Movie Search",
    artist: "Full Stack Development",
    description: "A movie search website for exploring films, ratings, and reviews. Please search any Movie First! .",
    duration: "4:09",
    technologies: ["Full Stack", "MERN Stack", "API Integration", "Real - Time"],
    codeUrl: "https://github.com/Nayeem-stud/Movie-Search",
    docsUrl: "https://github.com/Nayeem-stud/Movie-Search/blob/main/Project%20Documentation.pdf",
    liveUrl: "https://movie-search-information.netlify.app/"
  },
  {
    id: 6,
    title: "To-Do App",
    artist: "Full Stack Development",
    description: "A task management app for organizing, editing, and tracking tasks. Simple and intuitive user interface with full CRUD operations support.",
    duration: "3:22",
    technologies: ["MERN Stack", "CRUD Operations", "Real Time"],
    codeUrl: "https://github.com/Nayeem-stud/To-Do-List",
    docsUrl: "https://github.com/Nayeem-stud/To-Do-List/blob/main/Project%20Documentation.pdf",
    liveUrl: "https://github.com/Nayeem-stud/To-Do-List"
  },
  {
    id: 7,
    title: "QR Code Generator",
    artist: "Web Development",
    description: "A tool for generating QR codes from text input. Simple and efficient web-based tool for creating QR codes instantly.",
    duration: "2:45",
    technologies: ["HTML", "CSS", "JavaScript" , "API Integration"],
    codeUrl: "https://github.com/Nayeem-stud/QR-Genrator",
    docsUrl: "https://github.com/Nayeem-stud/QR-Genrator/blob/main/Project%20Documentation.pdf",
    liveUrl: "https://text-qr-genrator.netlify.app/"
  },
  {
    id: 8,
    title: "Inventory Management with R",
    artist: "Data Management",
    description: "This R script provides a simple command-line interface to manage an e-commerce inventory.",
    duration: "1:04",
    technologies: ["Kaggle Dataset", "Data Management", "R Programming"],
    codeUrl: "https://github.com/Nayeem-stud/Inventry-Managment-R",
    docsUrl: "https://github.com/Nayeem-stud/Inventry-Managment-R/blob/main/Project%20Documentation.pdf",
    liveUrl: "https://github.com/Nayeem-stud/Inventry-Managment-R"
  },
  {
    id: 9,
    title: "My Portfolio",
    artist: "Showcase Development",
    description: "A portfolio website showcasing achievements, projects, and skills interactively.",
    duration: "1:33",
    technologies: ["React.js", "Loveable", "Professional Design"],
    codeUrl: "https://github.com/Nayeem-stud/nayeem-showcase",
    docsUrl: "https://github.com/Nayeem-stud/nayeem-showcase",
    liveUrl: "https://nayeem-showcase.lovable.app/"
  }  
];

export function PopularTracksSection() {
  const [showAllClicked, setShowAllClicked] = useState(false);
  
  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  const handleShowAllClick = () => {
    setShowAllClicked(true);
  };

  return (
    <section id="popular-tracks" className="px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-spotify-white">Popular Tracks</h2>
        <button 
          onClick={handleShowAllClick}
          className="text-spotify-gray hover:text-spotify-white text-sm font-medium"
        >
          {showAllClicked ? "Already Displayed !" : "Show all"}
        </button>
      </div>

      <div className="space-y-1">
        {/* Table Header */}
        <div className="grid grid-cols-[16px_6fr_2fr_100px] gap-2 md:gap-4 px-2 md:px-4 py-2 text-xs text-spotify-gray uppercase tracking-wider border-b border-spotify-gray-dark/30 mb-3">
          <div>#</div>
          <div>Title</div>
          <div className="hidden md:block">Album</div>
          <div className="flex items-center gap-2 justify-end">
            <Clock className="h-4 w-4" />
          </div>
        </div>

        {/* Track List */}
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="group grid grid-cols-[16px_6fr_2fr_100px] gap-2 md:gap-4 px-2 md:px-4 py-3 rounded-md hover:bg-spotify-hover transition-colors cursor-pointer"
            onClick={() => window.open('https://github.com/Nayeem-stud?tab=repositories', '_blank')}
          >
            {/* Track Number */}
            <div className="flex items-center">
              <span className="text-sm text-spotify-gray group-hover:hidden">
                {index + 1}
              </span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  openLink(project.liveUrl);
                }}
                className="hidden group-hover:flex items-center justify-center text-spotify-white hover:scale-105 transition-transform"
              >
                <Play className="h-4 w-4 fill-spotify-white" />
              </button>
            </div>

            {/* Track Info */}
            <div className="flex items-center min-w-0">
            <div className="min-w-0">
              <div 
                className="text-spotify-white font-medium truncate hover:underline cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  openLink(project.codeUrl);
                }}
              >
                {project.title}
              </div>
              <div className="text-sm text-spotify-gray truncate">
                {project.artist}
              </div>
            </div>
            </div>

            {/* Album */}
            <div className="hidden md:flex items-center min-w-0">
              <span className="text-sm text-spotify-gray truncate hover:text-spotify-white hover:underline cursor-pointer">
                Projects Collection
              </span>
            </div>

            {/* Actions & Duration */}
            <div className="flex items-center justify-end gap-2">
              <div className="hidden group-hover:flex items-center gap-1">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    openLink(project.liveUrl);
                  }}
                  className="p-2 text-spotify-gray hover:text-spotify-white transition-colors"
                  title="Live Demo"
                >
                  <ExternalLink className="h-4 w-4" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    openLink(project.docsUrl);
                  }}
                  className="p-2 text-spotify-gray hover:text-spotify-white transition-colors"
                  title="Add to liked songs"
                >
                  <Heart className="h-4 w-4" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    openLink(project.codeUrl);
                  }}
                  className="p-2 text-spotify-gray hover:text-spotify-white transition-colors"
                  title="More options"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
              <span className="text-sm text-spotify-gray group-hover:text-spotify-white min-w-[40px] text-right">
                {project.duration}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
