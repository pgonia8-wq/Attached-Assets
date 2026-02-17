import { useState, useEffect } from "react";
import { useUsers, useMe } from "@/hooks/use-users";
import { useSwipe } from "@/hooks/use-swipes";
import { SwipeCard } from "@/components/SwipeCard";
import { BottomNav } from "@/components/BottomNav";
import { PremiumModal } from "@/components/PremiumModal";
import { Button } from "@/components/ui/button";
import { RefreshCcw, X, Heart, Zap, Star } from "lucide-react";
import { User } from "@shared/schema";
import { useLocation } from "wouter";

export default function Discover() {
  const [_, setLocation] = useLocation();
  const { data: me, isLoading: meLoading } = useMe();
  const { data: users, isLoading: usersLoading, refetch } = useUsers();
  const swipeMutation = useSwipe();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showPremium, setShowPremium] = useState(false);

  // If not logged in or no profile, redirect to onboarding/profile
  useEffect(() => {
    if (!meLoading && !me) {
      setLocation("/profile"); // Assuming simplified flow where /profile creates user if needed
    }
  }, [me, meLoading, setLocation]);

  const handleSwipe = async (direction: "left" | "right" | "super") => {
    if (!users) return;
    const targetUser = users[currentIndex];
    
    // Optimistic UI update
    setCurrentIndex((prev) => prev + 1);
    
    try {
      await swipeMutation.mutateAsync({
        targetId: targetUser.id,
        direction,
      });
    } catch (err) {
      console.error("Swipe failed", err);
      // Ideally revert index here or show toast
    }
  };

  const handleManualSwipe = (direction: "left" | "right" | "super") => {
    // This connects buttons to the same logic, though without drag physics
    handleSwipe(direction);
  };

  if (meLoading || usersLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-muted-foreground animate-pulse">Finding your vibe...</p>
        </div>
      </div>
    );
  }

  const activeUsers = users?.slice(currentIndex) || [];
  const currentCard = activeUsers[0];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden relative">
      {/* Top Bar */}
      <header className="px-6 pt-4 pb-2 flex justify-between items-center z-10">
        <h1 className="text-2xl font-display font-bold text-gradient">RealVibe</h1>
        <div className="flex gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full bg-zinc-900/50 hover:bg-zinc-800 text-yellow-500"
            onClick={() => setShowPremium(true)}
          >
            <Zap className="w-5 h-5 fill-yellow-500" />
          </Button>
        </div>
      </header>

      {/* Card Stack Area */}
      <main className="flex-1 relative w-full max-w-md mx-auto my-4 px-4 h-[65vh]">
        {activeUsers.length > 0 ? (
          activeUsers.map((user, i) => (
            <SwipeCard 
              key={user.id} 
              user={user} 
              index={i} 
              onSwipe={(dir) => handleSwipe(dir)} 
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 glass-panel rounded-3xl">
            <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center mb-6">
              <RefreshCcw className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">No more vibes nearby</h3>
            <p className="text-muted-foreground mb-6">Expand your discovery settings or check back later.</p>
            <Button 
              onClick={() => refetch()}
              className="bg-primary hover:bg-primary/90 rounded-full px-8"
            >
              Refresh Feed
            </Button>
          </div>
        )}
      </main>

      {/* Action Buttons */}
      <div className="flex justify-center items-center gap-6 pb-24 z-10">
        <button 
          onClick={() => setShowPremium(true)} // Rewind is premium
          className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-yellow-500 hover:scale-110 transition-transform shadow-lg"
        >
          <RefreshCcw className="w-5 h-5" />
        </button>
        
        <button 
          onClick={() => handleManualSwipe("left")}
          className="w-16 h-16 rounded-full bg-zinc-900 border border-red-500/30 flex items-center justify-center text-red-500 hover:scale-110 hover:bg-red-500 hover:text-white transition-all duration-300 shadow-lg shadow-red-500/10"
        >
          <X className="w-8 h-8" />
        </button>
        
        <button 
          onClick={() => handleManualSwipe("super")}
          className="w-12 h-12 rounded-full bg-zinc-900 border border-blue-500/30 flex items-center justify-center text-blue-400 hover:scale-110 hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-lg shadow-blue-500/10"
        >
          <Star className="w-5 h-5 fill-current" />
        </button>

        <button 
          onClick={() => handleManualSwipe("right")}
          className="w-16 h-16 rounded-full bg-zinc-900 border border-green-500/30 flex items-center justify-center text-green-500 hover:scale-110 hover:bg-green-500 hover:text-white transition-all duration-300 shadow-lg shadow-green-500/10"
        >
          <Heart className="w-8 h-8 fill-current" />
        </button>
        
        <button 
          onClick={() => setShowPremium(true)}
          className="w-12 h-12 rounded-full bg-zinc-900 border border-purple-500/30 flex items-center justify-center text-purple-500 hover:scale-110 hover:bg-purple-500 hover:text-white transition-all duration-300 shadow-lg shadow-purple-500/10"
        >
          <Zap className="w-5 h-5 fill-current" />
        </button>
      </div>

      <PremiumModal open={showPremium} onOpenChange={setShowPremium} />
      <BottomNav />
    </div>
  );
}
