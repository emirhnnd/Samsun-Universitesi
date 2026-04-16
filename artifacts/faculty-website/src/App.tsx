import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import ScrollToTop from "@/components/layout/ScrollToTop";
import PageTransition from "@/components/layout/PageTransition";

import Home from "@/pages/home";
import Bolumumuz from "@/pages/fakultemiz";
import Egitim from "@/pages/bolumler";
import Personel from "@/pages/personel";
import Iletisim from "@/pages/iletisim";

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <ScrollToTop />
      <PageTransition>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/bolumumuz" component={Bolumumuz} />
          <Route path="/egitim" component={Egitim} />
          <Route path="/personel" component={Personel} />
          <Route path="/iletisim" component={Iletisim} />
          <Route component={NotFound} />
        </Switch>
      </PageTransition>
    </>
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
