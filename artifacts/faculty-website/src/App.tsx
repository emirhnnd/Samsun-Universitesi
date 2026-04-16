import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Import pages
import Home from "@/pages/home";
import Fakultemiz from "@/pages/fakultemiz";
import Bolumler from "@/pages/bolumler";
import Personel from "@/pages/personel";
import Ogrenci from "@/pages/ogrenci";
import Duyurular from "@/pages/duyurular";
import Haberler from "@/pages/haberler";
import Iletisim from "@/pages/iletisim";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/fakultemiz" component={Fakultemiz} />
      <Route path="/bolumler" component={Bolumler} />
      <Route path="/personel" component={Personel} />
      <Route path="/ogrenci" component={Ogrenci} />
      <Route path="/duyurular" component={Duyurular} />
      <Route path="/haberler" component={Haberler} />
      <Route path="/iletisim" component={Iletisim} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;