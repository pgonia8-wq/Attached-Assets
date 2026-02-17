import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { tiers } from "@shared/schema";
import { Check, Crown, Star, Zap } from "lucide-react";
import { useState } from "react";
import { useSubscribe } from "@/hooks/use-users";
import { MiniKit } from "@/lib/minikit";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface PremiumModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PLANS = [
  {
    id: "plus",
    name: "Plus",
    price: 10,
    icon: Star,
    color: "text-blue-400",
    gradient: "from-blue-500/20 to-blue-600/5",
    features: ["Unlimited Likes", "Rewind Last Swipe"],
  },
  {
    id: "gold",
    name: "Gold",
    price: 25,
    icon: Crown,
    color: "text-amber-400",
    gradient: "from-amber-500/20 to-amber-600/5",
    features: ["See Who Likes You", "5 Super Likes/day", "Boost Profile"],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: 60,
    icon: Zap,
    color: "text-purple-400",
    gradient: "from-purple-500/20 to-purple-600/5",
    features: ["Priority Likes", "Message Before Match", "All Gold Features"],
  },
];

export function PremiumModal({ open, onOpenChange }: PremiumModalProps) {
  const [selectedPlan, setSelectedPlan] = useState("gold");
  const [isProcessing, setIsProcessing] = useState(false);
  const subscribe = useSubscribe();
  const { toast } = useToast();

  const handleSubscribe = async () => {
    const plan = PLANS.find(p => p.id === selectedPlan);
    if (!plan) return;

    setIsProcessing(true);
    try {
      // 1. Process payment via Worldcoin
      await MiniKit.pay(plan.price, `Subscribe to ${plan.name}`);
      
      // 2. Update backend
      await subscribe.mutateAsync({ plan: plan.id as any });
      
      toast({
        title: "Welcome to the club! 🌟",
        description: `You are now a ${plan.name} member.`,
      });
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-zinc-950 border-zinc-800 text-white sm:max-w-md max-h-[90vh] overflow-y-auto no-scrollbar">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-display font-bold">
            Upgrade Your <span className="text-gradient">Vibe</span>
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {PLANS.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            const Icon = plan.icon;
            
            return (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={cn(
                  "relative cursor-pointer rounded-2xl border p-4 transition-all duration-200",
                  isSelected 
                    ? `border-${plan.color.split("-")[1]} bg-gradient-to-r ${plan.gradient}`
                    : "border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900"
                )}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-lg bg-black/20", plan.color)}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{plan.name}</h3>
                      <p className="text-sm text-muted-foreground">{plan.price} WLD / month</p>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-zinc-300">
                      <Check className="w-3 h-3 mr-2 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleSubscribe}
          disabled={isProcessing}
          className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? "Processing..." : `Get ${PLANS.find(p => p.id === selectedPlan)?.name}`}
        </button>
      </DialogContent>
    </Dialog>
  );
}
