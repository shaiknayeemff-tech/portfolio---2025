import { MoreHorizontal, X, BarChart3, Plus, Home, Search, Library } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const topNavItems = [
  { icon: MoreHorizontal, id: "menu", tooltip: "Menu" },
  { icon: X, id: "close", tooltip: "Close" },
];

const mainNavItems = [
  { icon: BarChart3, id: "stats", tooltip: "Statistics" },
  { icon: Plus, id: "add", tooltip: "Add New" },
];

import mainAvatar from "@/assets/main-avatar.jpg";
import softwareDevAvatar from "@/assets/software-dev-avatar.jpg";
import webDevAvatar from "@/assets/web-dev-avatar.jpg";
import aiMlAvatar from "@/assets/ai-ml-avatar.jpg";
import dataScientistAvatar from "@/assets/data-scientist-avatar.jpg";
import defaultImage from "@/assets/default-image.png";

const professionProfiles = [
  {
    id: "main",
    name: "Main",
    avatar: mainAvatar,
    color: "bg-red-500",
    initials: "M",
    route: "/"
  },
  {
    id: "software-dev",
    name: "Software Developer",
    avatar: softwareDevAvatar,
    color: "bg-blue-500",
    initials: "SD",
    route: "/software-developer"
  },
  {
    id: "web-dev", 
    name: "Full-Stack Web Developer",
    avatar: webDevAvatar,
    color: "bg-green-500",
    initials: "WD",
    route: "/web-developer"
  },
  {
    id: "ai-ml-dev",
    name: "AI/ML Engineer", 
    avatar: aiMlAvatar,
    color: "bg-purple-500",
    initials: "AI",
    route: "/ai-ml-engineer"
  },
  {
    id: "data-science",
    name: "Associate Data Scientist",
    avatar: dataScientistAvatar, 
    color: "bg-orange-500",
    initials: "DS",
    route: "/data-scientist"
  },
  {
    id: "add-button",
    name: "Add New Profile",
    avatar: null,
    color: "bg-muted",
    initials: "+",
    route: null,
    isAddButton: true
  }
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = location.hash?.replace('#', '') || 'home';

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavAction = (actionId: string) => {
    switch (actionId) {
      case 'menu':
        console.log('Menu clicked');
        break;
      case 'close':
        console.log('Close clicked');
        break;
      case 'stats':
        scrollToSection('skills');
        break;
      case 'add':
        scrollToSection('projects');
        break;
      default:
        break;
    }
  };

  const handleProfileClick = (profile: any) => {
    if (profile.isAddButton) {
      console.log('Add new profile clicked');
      return;
    }
    if (profile.route) {
      navigate(profile.route);
    }
  };

  return (
    <Sidebar className="bg-sidebar rounded-none border-0 w-16 h-full">
      <SidebarContent className="px-2 py-4">
        {/* Top Navigation Icons */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {topNavItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => handleNavAction(item.id)}
                    className="w-10 h-10 p-0 rounded-full bg-transparent hover:bg-spotify-hover text-muted-foreground hover:text-foreground flex items-center justify-center"
                    tooltip={item.tooltip}
                  >
                    <item.icon className="h-4 w-4" />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Main Navigation Icons */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => handleNavAction(item.id)}
                    className="w-10 h-10 p-0 rounded-full bg-transparent hover:bg-spotify-hover text-muted-foreground hover:text-foreground flex items-center justify-center"
                    tooltip={item.tooltip}
                  >
                    <item.icon className="h-4 w-4" />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className="my-4 bg-sidebar-border" />

        {/* Professional Profiles */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-3">
              {professionProfiles.map((profile) => (
                <SidebarMenuItem key={profile.id}>
                  <SidebarMenuButton
                    onClick={() => handleProfileClick(profile)}
                    className={`w-10 h-10 p-0 rounded-full hover:scale-105 transition-transform duration-200 ${
                      location.pathname === profile.route ? 'ring-2 ring-primary' : ''
                    }`}
                    tooltip={profile.name}
                  >
                    {profile.isAddButton ? (
                      <div className="w-10 h-10 border-2 border-dashed border-muted-foreground/50 hover:border-primary/50 rounded-full flex items-center justify-center transition-colors">
                        <Plus className="h-5 w-5 text-muted-foreground hover:text-primary" />
                      </div>
                    ) : (
                      <Avatar className="w-10 h-10 border-2 border-transparent hover:border-primary/50 transition-all duration-200">
                        <AvatarImage 
                          src={profile.avatar} 
                          alt={profile.name}
                          onError={(e) => {
                            const target = e.currentTarget as HTMLImageElement;
                            target.src = defaultImage;
                          }}
                        />
                        <AvatarFallback className={`${profile.color} text-white font-semibold text-xs`}>
                          {profile.initials}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}