import type { ReactNode } from "react";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Contacts from "./pages/Contacts";
import Vault from "./pages/Vault";
import Tasks from "./pages/Tasks";
import Messages from "./pages/Messages";
import Review from "./pages/Review";
import Explorer from "./pages/Explorer";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Origin lock for https://jaireddy.uk/portal
const ALLOWED_ORIGINS = ["https://jaireddy.uk", "https://www.jaireddy.uk"];

const OriginGuard = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const origin = window.location.origin;
    const isDev = import.meta.env.DEV;
    
    if (!isDev && !ALLOWED_ORIGINS.includes(origin)) {
      document.body.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:system-ui;flex-direction:column;gap:1rem;">
          <h1 style="color:#991b1b;font-size:2rem;">Access Denied</h1>
          <p style="color:#666;">This portal is only accessible at <strong>https://jaireddy.uk/portal</strong></p>
        </div>
      `;
    }
  }, []);
  
  return <>{children}</>;
};

const DASHBOARD_ROUTES: Array<{ path: string; element: ReactNode }> = [
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/contacts", element: <Contacts /> },
  { path: "/vault", element: <Vault /> },
  { path: "/tasks", element: <Tasks /> },
  { path: "/messages", element: <Messages /> },
  { path: "/review", element: <Review /> },
  { path: "/explorer", element: <Explorer /> },
];

const withDashboardLayout = (page: ReactNode) => (
  <ProtectedRoute>
    <DashboardLayout>{page}</DashboardLayout>
  </ProtectedRoute>
);

const App = () => {
  // Use /portal basename only in production, root in development
  const isPortalPath =
    typeof window !== "undefined" && window.location.pathname.startsWith("/portal");
  const basename = import.meta.env.PROD || isPortalPath ? "/portal" : "/";
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <OriginGuard>
          <Toaster />
          <Sonner />
          <BrowserRouter basename={basename}>
            <AuthProvider>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                {DASHBOARD_ROUTES.map(({ path, element }) => (
                  <Route key={path} path={path} element={withDashboardLayout(element)} />
                ))}
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AuthProvider>
          </BrowserRouter>
        </OriginGuard>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
