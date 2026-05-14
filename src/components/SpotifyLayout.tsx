import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { TopNavigation } from "@/components/TopNavigation";
import { PlayerControls } from "@/components/PlayerControls";
import { MobileNavigation } from "@/components/MobileNavigation";
import { LoadingScreen } from "@/components/LoadingScreen";
import { QuickActionsSheet } from "@/components/QuickActionsSheet";
import { QuickActionsPanel } from "@/components/QuickActionsPanel";

interface SpotifyLayoutProps {
  children: React.ReactNode;
}

export function SpotifyLayout({ children }: SpotifyLayoutProps) {
  const [showLoading, setShowLoading] = useState(true);

  if (showLoading) {
    return <LoadingScreen onLoadComplete={() => setShowLoading(false)} />;
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen w-full bg-background flex">
        {/* Mobile Navigation */}
        <div className="md:hidden">
          <MobileNavigation />
        </div>
        
        {/* Desktop Top Navigation */}
        <div className="hidden md:block fixed top-0 left-16 right-0 z-40">
          <TopNavigation />
        </div>
        
        {/* Quick Actions: mobile trigger */}
        <div className="md:hidden fixed top-14 left-3 z-50">
          <QuickActionsSheet />
        </div>

        {/* Left Sidebar - Fixed positioning */}
        <div className="hidden md:flex fixed left-0 top-0 bottom-0 z-30 w-16">
          <AppSidebar />
        </div>

        {/* Quick Actions: desktop panel */}
        <QuickActionsPanel />
        
        {/* Main Content */}
        <main className="flex-1 bg-gradient-to-b from-spotify-dark to-spotify-black overflow-hidden md:ml-[424px] md:mb-20">
          <div className="h-full overflow-y-auto scroll-smooth pt-16 md:pt-16 pb-20 md:pb-0">
            <div className="animate-fade-in">
              {children}
            </div>
          </div>
        </main>
        
        {/* Bottom Player Controls - Fixed positioning */}
        <div className="fixed bottom-0 left-0 right-0 md:left-[424px] z-50">
          <PlayerControls />
        </div>
      </div>
    </SidebarProvider>
  );
}
