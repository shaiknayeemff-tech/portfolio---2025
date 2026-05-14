import { Code2, Database, Cloud, Palette, Brain, Settings } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ElementType;
  skills: {
    name: string;
    level: "Beginner" | "Developing" | "Proficient" | "Advanced";
    color: string;
  }[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "Python", level: "Proficient", color: "from-yellow-400 to-blue-500" },
      { name: "JavaScript", level: "Developing", color: "from-yellow-400 to-yellow-600" },
      { name: "C++", level: "Developing", color: "from-blue-400 to-blue-600" },
      { name: "Java", level: "Developing", color: "from-red-400 to-orange-500" },
    ]
  },
  {
    id: "web",
    title: "Web Development",
    icon: Settings,
    skills: [
      { name: "React.js", level: "Proficient", color: "from-blue-400 to-cyan-400" },
      { name: "Node.js", level: "Proficient", color: "from-green-400 to-green-600" },
      { name: "Express.js", level: "Developing", color: "from-gray-400 to-gray-600" },
      { name: "Django", level: "Developing", color: "from-green-600 to-green-800" },
    ]
  },
  {
    id: "databases",
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB", level: "Proficient", color: "from-green-400 to-green-600" },
      { name: "MySQL", level: "Proficient", color: "from-blue-400 to-blue-600" },
      { name: "PostgreSQL", level: "Developing", color: "from-blue-500 to-indigo-600" },
    ]
  },
  {
    id: "ai-ml",
    title: "AI/ML & Data Science",
    icon: Brain,
    skills: [
      { name: "Machine Learning", level: "Proficient", color: "from-purple-400 to-pink-500" },
      { name: "Deep Learning", level: "Developing", color: "from-indigo-400 to-purple-600" },
      { name: "Data Analysis", level: "Proficient", color: "from-cyan-400 to-blue-500" },
      { name: "Computer Vision", level: "Developing", color: "from-orange-400 to-red-500" },
    ]
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { name: "AWS", level: "Developing", color: "from-orange-400 to-yellow-500" },
      { name: "Google Cloud", level: "Developing", color: "from-blue-400 to-red-500" },
      { name: "Git & GitHub", level: "Proficient", color: "from-gray-600 to-gray-800" },
      { name: "Docker", level: "Beginner", color: "from-blue-400 to-blue-600" },
    ]
  },
  {
    id: "tools",
    title: "Tools & Design",
    icon: Palette,
    skills: [
      { name: "VS Code", level: "Proficient", color: "from-blue-500 to-blue-700" },
      { name: "Figma", level: "Developing", color: "from-pink-400 to-purple-500" },
      { name: "Canva Design", level: "Proficient", color: "from-orange-400 to-red-500" },
    ]
  }
];

const getLevelColor = (level: string) => {
  switch (level) {
    case "Advanced": return "bg-primary text-primary-foreground";
    case "Proficient": return "bg-blue-500/20 text-blue-400";
    case "Developing": return "bg-yellow-500/20 text-yellow-400";
    case "Beginner": return "bg-gray-500/20 text-gray-400";
    default: return "bg-gray-500/20 text-gray-400";
  }
};

export function SkillsSection() {
  return (
    <section id="skills" className="px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-foreground">Made For You</h2>
        <p className="text-muted-foreground">Your technology expertise</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <Card 
            key={category.id}
            className="bg-spotify-card border-0 rounded-lg p-6 hover:bg-spotify-hover transition-all duration-300 group cursor-pointer"
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                <category.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {category.skills.length} skills
                </p>
              </div>
            </div>

            {/* Skills List */}
            <div className="space-y-3">
              {category.skills.map((skill, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${skill.color}`} />
                    <span className="text-sm text-foreground">{skill.name}</span>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={`text-xs ${getLevelColor(skill.level)} border-0`}
                  >
                    {skill.level}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">4+</div>
          <p className="text-sm text-muted-foreground">Internships Done</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">5+</div>
          <p className="text-sm text-muted-foreground">Projects Completed</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">100%</div>
          <p className="text-sm text-muted-foreground">Success Rate</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">6+</div>
          <p className="text-sm text-muted-foreground">Professional Certifications</p>
        </div>
      </div>
    </section>
  );
}
