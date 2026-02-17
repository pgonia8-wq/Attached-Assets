import { BottomNav } from "@/components/BottomNav";
import { MessageCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Matches() {
  // Mock matches data
  const matches = [
    { id: 1, name: "Sarah", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", lastMessage: "Hey! How's your day going?", time: "2m" },
    { id: 2, name: "Jessica", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150", lastMessage: "Loved that hiking spot you shared!", time: "1h" },
  ];

  const newMatches = [
    { id: 3, name: "Emily", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150" },
    { id: 4, name: "Chloe", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <header className="px-6 pt-8 pb-4">
        <h1 className="text-2xl font-display font-bold mb-4">Messages</h1>
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search matches" 
            className="pl-10 bg-zinc-900 border-zinc-800 rounded-xl"
          />
        </div>
      </header>

      <div className="px-6 space-y-6">
        {/* New Matches Row */}
        <div>
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">New Matches</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {newMatches.map(match => (
              <div key={match.id} className="flex flex-col items-center gap-2 min-w-[70px]">
                <div className="w-16 h-16 rounded-full border-2 border-primary p-0.5">
                  <img src={match.avatar} alt={match.name} className="w-full h-full rounded-full object-cover" />
                </div>
                <span className="text-xs font-medium">{match.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Message List */}
        <div>
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Recent</h2>
          <div className="space-y-2">
            {matches.map(match => (
              <div key={match.id} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-zinc-900/50 transition-colors cursor-pointer">
                <div className="relative">
                  <img src={match.avatar} alt={match.name} className="w-14 h-14 rounded-full object-cover" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold truncate">{match.name}</h3>
                    <span className="text-xs text-muted-foreground">{match.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{match.lastMessage}</p>
                </div>
              </div>
            ))}
            
            {/* Empty State Mock */}
            {matches.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No messages yet. Keep swiping!</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
