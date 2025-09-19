import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Data from "./pages/Data";
import Users from "./pages/settings/Users";
import Roles from "./pages/settings/Roles";
import Definitions from "./pages/settings/Definitions";
import DashboardLayout from "./components/layout/DashboardLayout";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Login Route */}
          <Route path="/" element={<Login />} />
          
          {/* Dashboard Routes with Layout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="reports" element={<Reports />} />
            <Route path="data" element={<Data />} />
            <Route path="settings/users" element={<Users />} />
            <Route path="settings/roles" element={<Roles />} />
            <Route path="settings/definitions" element={<Definitions />} />
          </Route>
          
          {/* Redirect reports, data and settings to dashboard routes */}
          <Route path="/reports" element={<DashboardLayout />}>
            <Route index element={<Reports />} />
          </Route>
          <Route path="/data" element={<DashboardLayout />}>
            <Route index element={<Data />} />
          </Route>
          <Route path="/settings/users" element={<DashboardLayout />}>
            <Route index element={<Users />} />
          </Route>
          <Route path="/settings/roles" element={<DashboardLayout />}>
            <Route index element={<Roles />} />
          </Route>
          <Route path="/settings/definitions" element={<DashboardLayout />}>
            <Route index element={<Definitions />} />
          </Route>
          
          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
