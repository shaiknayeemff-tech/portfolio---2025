import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SoftwareDeveloper from "./pages/SoftwareDeveloper";
import WebDeveloper from "./pages/WebDeveloper";
import AIMMLEngineer from "./pages/AIMMLEngineer";
import DataScientist from "./pages/DataScientist";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/software-developer" element={<SoftwareDeveloper />} />
          <Route path="/web-developer" element={<WebDeveloper />} />
          <Route path="/ai-ml-engineer" element={<AIMMLEngineer />} />
          <Route path="/data-scientist" element={<DataScientist />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
