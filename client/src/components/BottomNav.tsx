import { Link, useLocation } from "wouter";
import { Flame, Heart, MessageCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Flame, label: "Discover" },
    { href: "/likes", icon: Heart, label: "Likes" },
    { href: "/matches", icon: MessageCircle, label: "Matches" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-white/5 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.href} href={item.href} className="flex-1 flex flex-col items-center justify-center py-2 group cursor-pointer">
              <div className={cn(
                "relative p-2 rounded-xl transition-all duration-300",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground group-hover:text-primary/60"
              )}>
                <Icon className={cn(
                  "w-6 h-6 transition-transform duration-300",
                  isActive && "scale-110"
                )} />
                
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
