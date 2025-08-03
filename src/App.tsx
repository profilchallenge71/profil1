import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import Contact from "./pages/Contact";
import ChallengePage from "./components/ChallengePage";
import VotePage from "./components/VotePage";
import ResultsPage from "./components/ResultsPage";
import CreateChallenge from "./components/CreateChallenge";
import NotFound from "./pages/NotFound";
import VsPage from "./components/VsPage"; // تم استيراد صفحة Vs الجديدة

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/challenge/:id" element={<ChallengePage />} />
          <Route path="/vote/:id" element={<VotePage />} />
          <Route path="/results/:id" element={<ResultsPage />} />
          <Route path="/start" element={<CreateChallenge />} />
          <Route path="/vs" element={<VsPage />} /> {/* مسار صفحة Vs الجديدة */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;