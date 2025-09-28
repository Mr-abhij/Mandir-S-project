// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Index from "./pages/Index";
// import BookTokenPage from "./pages/BookTokenPage";
// import MyTokensPage from "./pages/MyTokensPage";
// import CrowdStatusPage from "./pages/CrowdStatusPage";
// import ForecastPage from "./pages/ForecastPage";
// import AlertsPage from "./pages/AlertsPage";
// import AuthorityPage from "./pages/AuthorityPage";
// import AuthorityDashboardPage from "./pages/AuthorityDashboardPage";
// import LEDBoardPage from "./pages/LEDBoardPage";
// import KioskPage from "./pages/KioskPage";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Index />} />
//           <Route path="/book-token" element={<BookTokenPage />} />
//           <Route path="/my-tokens" element={<MyTokensPage />} />
//           <Route path="/crowd-status" element={<CrowdStatusPage />} />
//           <Route path="/forecast" element={<ForecastPage />} />
//           <Route path="/alerts" element={<AlertsPage />} />
//           <Route path="/authority" element={<AuthorityPage />} />
//           <Route path="/authority/dashboard" element={<AuthorityDashboardPage />} />
//           <Route path="/public/led-board" element={<LEDBoardPage />} />
//           <Route path="/public/kiosk" element={<KioskPage />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import LandingPage from "./pages/LandingPage"; // ✅ Front page
import BookTokenPage from "./pages/BookTokenPage";
import MyTokensPage from "./pages/MyTokensPage";
import CrowdStatusPage from "./pages/CrowdStatusPage";
import ForecastPage from "./pages/ForecastPage";
import AlertsPage from "./pages/AlertsPage";
import AuthorityPage from "./pages/AuthorityPage";
import AuthorityDashboardPage from "./pages/AuthorityDashboardPage";
import LEDBoardPage from "./pages/LEDBoardPage";
import KioskPage from "./pages/KioskPage";
import NotFound from "./pages/NotFound";

// New feature pages
import TrafficPage from "./pages/TrafficPage";
import PilgrimEngagementPage from "./pages/PilgrimEngagementPage";
import AccessibilityPage from "./pages/AccessibilityPage";
import EmergencySafetyPage from "./pages/EmergencySafetyPage";
import PilgrimEmergencyPage from "./pages/PilgrimEmergencyPage";
import TempleAssistantPage from "./pages/TempleAssistantPage";
import SmartRecommendationsPage from "./pages/SmartRecommendationsPage";
import PilgrimageAnalyticsPage from "./pages/PilgrimageAnalyticsPage";
import SpecialNeedsSupportPage from "./pages/SpecialNeedsSupportPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* ✅ Root path → Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* User routes */}
          <Route path="/book-token" element={<BookTokenPage />} />
          <Route path="/my-tokens" element={<MyTokensPage />} />
          <Route path="/crowd-status" element={<CrowdStatusPage />} />
          <Route path="/forecast" element={<ForecastPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          
          {/* New feature routes */}
          <Route path="/traffic" element={<TrafficPage />} />
          <Route path="/pilgrim-info" element={<PilgrimEngagementPage />} />
          <Route path="/accessibility" element={<AccessibilityPage />} />
          <Route path="/emergency-sos" element={<PilgrimEmergencyPage />} />
          <Route path="/temple-assistant" element={<TempleAssistantPage />} />
          <Route path="/smart-recommendations" element={<SmartRecommendationsPage />} />
          <Route path="/pilgrimage-analytics" element={<PilgrimageAnalyticsPage />} />
          <Route path="/special-needs" element={<SpecialNeedsSupportPage />} />

          {/* Authority routes */}
          <Route path="/authority" element={<AuthorityPage />} />
          <Route path="/authority/dashboard" element={<AuthorityDashboardPage />} />
          <Route path="/authority/emergency-safety" element={<EmergencySafetyPage />} />

          {/* ✅ Alias for /admin - redirects to login first */}
          <Route path="/admin" element={<AuthorityPage />} />

          {/* Public displays */}
          <Route path="/public/led-board" element={<LEDBoardPage />} />
          <Route path="/public/kiosk" element={<KioskPage />} />

          {/* 404 fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
