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

// Allow-list domains via env: VITE_ALLOWED_ORIGINS="https://domain1,https://domain2"
const ALLOWED_ORIGINS =
  (import.meta.env.VITE_ALLOWED_ORIGINS as string | undefined)
    ?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean) ?? [];

const OriginGuard = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const origin = window.location.origin;
    const isDev = import.meta.env.DEV;
    const shouldEnforce = !isDev && ALLOWED_ORIGINS.length > 0;
    
    if (shouldEnforce && !ALLOWED_ORIGINS.includes(origin)) {
      document.body.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:system-ui;flex-direction:column;gap:1rem;">
          <h1 style="color:#991b1b;font-size:2rem;">Access Denied</h1>
          <p style="color:#666;">This portal is only accessible from approved domains.</p>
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
  const basePath = (import.meta.env.VITE_BASE_PATH as string | undefined) ?? "/";
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <OriginGuard>
          <Toaster />
          <Sonner />
          <BrowserRouter basename={basePath}>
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
