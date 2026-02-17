import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Discover from "@/pages/Discover";
import Profile from "@/pages/Profile";
import Matches from "@/pages/Matches";
import Likes from "@/pages/Likes";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Discover} />
      <Route path="/profile" component={Profile} />
      <Route path="/matches" component={Matches} />
      <Route path="/likes" component={Likes} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-primary/30">
          <Router />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
