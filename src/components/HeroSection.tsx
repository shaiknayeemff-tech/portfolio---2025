import { Play, Shuffle, Heart, MoreHorizontal, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import profilePhoto from "@/assets/profile-photo.png";

export function HeroSection() {
  const handleDownloadResume = () => {
    window.open('https://drive.google.com/file/d/1f-YTV6HL9J5OAPB1M8ZazZXehHwtGmaY/view', '_blank');
  };

  return (
    <div className="relative">
      {/* Hero Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-spotify-green/30 via-spotify-green/10 to-transparent" />
      
      <div className="relative px-8 pt-8 pb-8">
        {/* Artist Header */}
        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 mb-8">
          {/* Profile Picture */}
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-lg shadow-2xl flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img 
              src={profilePhoto} 
              alt="Shaik Abdul Nayeem"
              className="w-full h-full object-cover object-center scale-110 transition-transform duration-300"
              style={{ objectPosition: 'center 00%' }}
            />
          </div>
          
          {/* Artist Info */}
          <div className="flex-1 min-w-0 text-center md:text-left md:pb-6">
            <div className="text-sm text-spotify-white mb-2">Aspiring Developer</div>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-spotify-white mb-4 leading-none tracking-tight">
              Shaik Abdul Nayeem
            </h1>
            <p className="text-lg md:text-xl text-spotify-gray mb-6">
              Software Engineer & Full Stack Developer
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-spotify-gray flex-wrap">
              <span>Recent Graduate</span>
              <span className="hidden sm:inline">•</span>
              <span>5+ projects completed</span>
              <span className="hidden sm:inline">•</span>
              <span>100% success rate</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-6 mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.open('https://nayeem-showcase.lovable.app/', '_blank')}
              className="w-14 h-14 bg-spotify-green rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <Play className="h-6 w-6 fill-spotify-black text-spotify-black ml-1" />
            </button>
            
            <button 
              onClick={() => window.open('https://github.com/Nayeem-stud', '_blank')}
              className="w-8 h-8 flex items-center justify-center text-spotify-gray hover:text-spotify-white transition-all duration-200"
            >
              <Shuffle className="h-6 w-6" />
            </button>
            
            <button 
              onClick={() => window.open('#', 'blank')}
              className="w-8 h-8 flex items-center justify-center text-spotify-gray hover:text-spotify-white transition-all duration-200"
            >
              <Heart className="h-6 w-6" />
            </button>
            
            <button 
              onClick={() => window.open('#', 'blank')}
              className="w-8 h-8 flex items-center justify-center text-spotify-gray hover:text-spotify-white transition-all duration-200"
            >
              <MoreHorizontal className="h-6 w-6" />
            </button>
          </div>
          
          <button 
            onClick={handleDownloadResume}
            className="px-6 py-2 bg-spotify-green text-spotify-black font-semibold rounded-full hover:bg-spotify-green-hover transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </button>
        </div>

        {/* Bio Section */}
        <div className="max-w-4xl">
          <h2 className="text-2xl font-bold text-spotify-white mb-4">About the Artist</h2>
          <p className="text-spotify-gray leading-relaxed">
            Hi there! I'm Nayeem, an aspiring Software Developer and recent B.Tech graduate in 
            Artificial Intelligence and Machine Learning with hands-on experience in full-stack 
            development, specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js) 
            and Python. I'm passionate about solving complex challenges through innovative solutions, 
            always on the lookout for exciting projects that push my limits.
          </p>
        </div>
      </div>
    </div>
  );
}
