import { motion, useMotionValue, useTransform, useAnimation, PanInfo } from "framer-motion";
import { User } from "@shared/schema";
import { BadgeCheck, MapPin } from "lucide-react";

interface SwipeCardProps {
  user: User;
  onSwipe: (direction: "left" | "right") => void;
  index: number; // To stack them visually
}

export function SwipeCard({ user, onSwipe, index }: SwipeCardProps) {
  const controls = useAnimation();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  
  // Visual cues for swipe direction
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-150, -50], [1, 0]);
  
  // Background color change based on swipe
  const border = useTransform(
    x, 
    [-150, 0, 150], 
    ["1px solid #ef4444", "1px solid rgba(255,255,255,0.1)", "1px solid #22c55e"]
  );

  const handleDragEnd = async (_: any, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      await controls.start({ x: 500, opacity: 0, transition: { duration: 0.3 } });
      onSwipe("right");
    } else if (info.offset.x < -threshold) {
      await controls.start({ x: -500, opacity: 0, transition: { duration: 0.3 } });
      onSwipe("left");
    } else {
      controls.start({ x: 0, transition: { type: "spring", stiffness: 300, damping: 20 } });
    }
  };

  // Only render top 2 cards for performance and visual stacking
  if (index > 1) return null;

  return (
    <motion.div
      drag={index === 0 ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={controls}
      style={{
        x: index === 0 ? x : 0,
        rotate: index === 0 ? rotate : 0,
        opacity: index === 0 ? opacity : 1 - index * 0.05,
        scale: 1 - index * 0.05,
        zIndex: 10 - index,
        border: index === 0 ? border : "1px solid rgba(255,255,255,0.1)",
      }}
      className="absolute top-0 w-full h-full rounded-3xl overflow-hidden bg-zinc-900 shadow-2xl cursor-grab active:cursor-grabbing origin-bottom"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={user.photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop"} 
          alt={user.username}
          className="w-full h-full object-cover pointer-events-none"
        />
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90 pointer-events-none" />
      </div>

      {/* Swipe Indicators */}
      {index === 0 && (
        <>
          <motion.div 
            style={{ opacity: likeOpacity }} 
            className="absolute top-8 right-8 border-4 border-green-500 rounded-lg px-4 py-1 transform rotate-12 z-20 pointer-events-none"
          >
            <span className="text-green-500 font-bold text-4xl tracking-widest uppercase">LIKE</span>
          </motion.div>

          <motion.div 
            style={{ opacity: nopeOpacity }} 
            className="absolute top-8 left-8 border-4 border-red-500 rounded-lg px-4 py-1 transform -rotate-12 z-20 pointer-events-none"
          >
            <span className="text-red-500 font-bold text-4xl tracking-widest uppercase">NOPE</span>
          </motion.div>
        </>
      )}

      {/* User Info */}
      <div className="absolute bottom-0 w-full p-6 text-white pointer-events-none">
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-3xl font-bold font-display shadow-black drop-shadow-lg">{user.username}</h2>
          {user.isVerified && (
            <BadgeCheck className="w-6 h-6 text-blue-400 fill-blue-400/20" />
          )}
        </div>
        
        {user.location && (
          <div className="flex items-center gap-1 text-white/80 mb-3 text-sm">
            <MapPin className="w-4 h-4" />
            <span>2 miles away</span>
          </div>
        )}

        <p className="text-lg leading-snug text-white/90 line-clamp-2 drop-shadow-md">
          {user.bio || "No bio yet."}
        </p>

        {/* Tags or Interests could go here */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {["Music", "Travel", "Coffee"].map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-medium border border-white/10">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
