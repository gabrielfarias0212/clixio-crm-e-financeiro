
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ClientsProvider } from "@/contexts/ClientsContext";
import { TransactionsProvider } from "@/contexts/TransactionsContext";
import { FormsProvider } from "@/contexts/FormsContext";
import { AuthGuard } from "@/components/AuthGuard";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import ClientList from "./pages/ClientList";
import AddClient from "./pages/AddClient";
import EditClient from "./pages/EditClient";
import ClientDetail from "./pages/ClientDetail";
import ImportClients from "./pages/ImportClients";
import CashFlow from "./pages/CashFlow";
import Financas from "./pages/Financas";
import PersonalControl from "./pages/PersonalControl";
import Calendar from "./pages/Calendar";
import Budgets from "./pages/Budgets";
import CreateBudget from "./pages/CreateBudget";
import EditBudget from "./pages/EditBudget";
import BudgetDetail from "./pages/BudgetDetail";
import CRM from "./pages/CRM";
import Workflow from "./pages/Workflow";
import NotFound from "./pages/NotFound";
import Settings from "./pages/Settings";
import FormsPage from "./pages/Forms";
import ProofingGalleryPage from "./pages/ProofingGalleryPage";
import ProofingDashboard from "./pages/ProofingDashboard";
import GalleryDetail from "./pages/GalleryDetail";
import PublicFormPage from "./pages/PublicForm";
import ClientPortal from "./pages/ClientPortal";
import GuestPortal from "./pages/GuestPortal";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
          <Routes>
            <Route path="/auth" element={<Auth />} />
            {/* Public route — no auth required */}
            <Route path="/f/:token" element={<PublicFormPage />} />
        <Route path="/portal/:token" element={<ClientPortal />} />
        <Route path="/convidados/:token" element={<GuestPortal />} />
        <Route path="/galeria/:galleryId" element={<ProofingGalleryPage />} />
            <Route
              path="/*"
              element={
                <AuthGuard>
                  <ClientsProvider>
                    <TransactionsProvider>
                      <FormsProvider>
                        <Routes>
                          <Route path="/" element={<Index />} />
                          <Route path="/clients" element={<ClientList />} />
                          <Route path="/clients/add" element={<AddClient />} />
                          <Route path="/clients/:id/edit" element={<EditClient />} />
                          <Route path="/clients/:id" element={<ClientDetail />} />
                          <Route path="/clients/import" element={<ImportClients />} />
                          <Route path="/crm" element={<CRM />} />
                          <Route path="/workflow" element={<Workflow />} />
                          <Route path="/cash-flow" element={<CashFlow />} />
                          <Route path="/financas" element={<Financas />} />
                          <Route path="/personal" element={<PersonalControl />} />
                          <Route path="/calendar" element={<Calendar />} />
                          <Route path="/budgets" element={<Budgets />} />
                          <Route path="/budgets/create" element={<CreateBudget />} />
                          <Route path="/budgets/:id/edit" element={<EditBudget />} />
                          <Route path="/budgets/:id" element={<BudgetDetail />} />
                          <Route path="/forms" element={<FormsPage />} />
                          <Route path="/settings" element={<Settings />} />
                          <Route path="/galerias" element={<ProofingDashboard />} />
                          <Route path="/galerias/:galleryId" element={<GalleryDetail />} />
                          <Route path="*" element={<NotFound />} />
                        </Routes>
                      </FormsProvider>
                    </TransactionsProvider>
                  </ClientsProvider>
                </AuthGuard>
              }
            />
          </Routes>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
