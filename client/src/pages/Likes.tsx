import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Crown } from "lucide-react";

export default function Likes() {
  // This is a "Gold" feature page usually, so we'll add a blur effect overlay
  const blurredLikes = Array.from({ length: 6 });

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <header className="px-6 pt-8 pb-4 text-center">
        <h1 className="text-2xl font-display font-bold">Likes You</h1>
        <p className="text-muted-foreground text-sm">See who already liked you</p>
      </header>

      <div className="px-4">
        <div className="grid grid-cols-2 gap-4">
          {blurredLikes.map((_, i) => (
            <div key={i} className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900">
              <img 
                src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000}?w=300&fit=crop`} 
                alt="Hidden User" 
                className="w-full h-full object-cover blur-md opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                  <Crown className="w-4 h-4 text-yellow-500" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upsell Overlay */}
        <div className="fixed bottom-24 left-4 right-4 p-6 glass-panel rounded-3xl text-center border border-yellow-500/20 shadow-2xl shadow-yellow-500/10">
          <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-6 h-6 text-yellow-500" />
          </div>
          <h2 className="text-xl font-bold mb-2">Upgrade to Gold</h2>
          <p className="text-sm text-muted-foreground mb-4">See everyone who likes you and match instantly.</p>
          <Button className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-black font-bold rounded-xl py-6">
            Unlock My Likes
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
