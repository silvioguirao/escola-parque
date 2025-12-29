import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import DashboardLayout from "@/components/DashboardLayout";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Matricula from "./pages/Matricula";
import Contato from "./pages/Contato";
import Noticias from "./pages/Noticias";
import NoticiaDetalhes from "./pages/NoticiaDetalhes";
import Cursos from "./pages/Cursos";
import Galeria from "./pages/Galeria";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminEnrollments from "./pages/admin/Enrollments";
import AdminNews from "./pages/admin/News";
import AdminContacts from "./pages/admin/Contacts";
import AdminContentManagement from "./pages/admin/ContentManagement";
import AdminReports from "./pages/admin/Reports";
import ParentLogin from "./pages/ParentLogin";
import ParentDashboard from "./pages/ParentDashboard";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/matricula" component={Matricula} />
      <Route path="/contato" component={Contato} />
      <Route path="/noticias" component={Noticias} />
      <Route path="/noticias/:slug" component={NoticiaDetalhes} />
      <Route path="/cursos" component={Cursos} />
      <Route path="/galeria" component={Galeria} />
      
      {/* Parent Portal Routes */}
      <Route path="/parent/login" component={ParentLogin} />
      <Route path="/parent/dashboard" component={ParentDashboard} />
      
      {/* Admin Routes - Wrapped in DashboardLayout */}
      <Route path="/admin">
        {() => (
          <DashboardLayout>
            <AdminDashboard />
          </DashboardLayout>
        )}
      </Route>
      <Route path="/admin/enrollments">
        {() => (
          <DashboardLayout>
            <AdminEnrollments />
          </DashboardLayout>
        )}
      </Route>
      <Route path="/admin/news">
        {() => (
          <DashboardLayout>
            <AdminNews />
          </DashboardLayout>
        )}
      </Route>
      <Route path="/admin/contacts">
        {() => (
          <DashboardLayout>
            <AdminContacts />
          </DashboardLayout>
        )}
      </Route>
      <Route path="/admin/content">
        {() => (
          <DashboardLayout>
            <AdminContentManagement />
          </DashboardLayout>
        )}
      </Route>
      <Route path="/admin/reports">
        {() => (
          <DashboardLayout>
            <AdminReports />
          </DashboardLayout>
        )}
      </Route>

      {/* 404 Routes */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
