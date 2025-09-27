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

          {/* Authority routes */}
          <Route path="/authority" element={<AuthorityPage />} />
          <Route path="/authority/dashboard" element={<AuthorityDashboardPage />} />

          {/* ✅ Alias for /admin */}
          <Route path="/admin" element={<AuthorityDashboardPage />} />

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
