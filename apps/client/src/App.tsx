import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { FaultDialogProvider } from "@/components/faults/FaultDialogProvider";
import { FaultTicketsProvider } from "@/hooks/useFaultTickets";
import DashboardPage from "./pages/dashboard/Index";
import FaultReportsPage from "./pages/reports/Index";
import LaboratoriesPage from "./pages/laboratories/Index";
import NotFound from "./pages/not-found/Index";

const App = () => (
  <TooltipProvider>
    <Sonner theme="light" richColors position="top-right" closeButton />
    <BrowserRouter>
      <FaultTicketsProvider>
        <FaultDialogProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/reports" element={<FaultReportsPage />} />
              <Route path="/laboratories" element={<LaboratoriesPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </FaultDialogProvider>
      </FaultTicketsProvider>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
