import { useMe, useUpdateProfile, useVerifyUser } from "@/hooks/use-users";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { BadgeCheck, Shield, Settings, Camera, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { MiniKit } from "@/lib/minikit";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const { data: user, isLoading } = useMe();
  const updateProfile = useUpdateProfile();
  const verifyUser = useVerifyUser();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    username: "",
    bio: "",
    invisible: false,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username,
        bio: user.bio || "",
        invisible: user.invisible,
      });
    }
  }, [user]);

  const handleVerify = async () => {
    try {
      const proof = await MiniKit.verify();
      if (proof) {
        await verifyUser.mutateAsync({
          proof: proof.proof,
          verification_level: proof.verification_level,
        });
        toast({
          title: "Verified!",
          description: "Your World ID has been successfully verified.",
        });
      }
    } catch (error) {
      toast({
        title: "Verification Failed",
        description: "Could not verify World ID.",
        variant: "destructive",
      });
    }
  };

  const handleSave = async () => {
    try {
      await updateProfile.mutateAsync(formData);
      toast({ title: "Profile saved" });
    } catch (error) {
      toast({ title: "Error saving profile", variant: "destructive" });
    }
  };

  if (isLoading) return <div className="min-h-screen bg-black" />;

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* Profile Header */}
      <div className="relative h-48 bg-gradient-to-b from-primary/20 to-background flex items-center justify-center">
        <div className="absolute -bottom-16">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-background overflow-hidden bg-zinc-800">
              <img 
                src={user?.photoUrl || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&fit=crop"} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-white shadow-lg hover:scale-105 transition-transform">
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20 px-6 max-w-md mx-auto space-y-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl font-bold font-display">{user?.username}</h1>
            {user?.isVerified && <BadgeCheck className="w-5 h-5 text-blue-400 fill-blue-400/20" />}
          </div>
          <p className="text-sm text-muted-foreground uppercase tracking-wider mt-1 font-medium">{user?.tier} MEMBER</p>
        </div>

        {/* Verification Card */}
        {!user?.isVerified && (
          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-white text-black">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Verify with World ID</h3>
                <p className="text-xs text-muted-foreground">Get the blue tick & more matches</p>
              </div>
            </div>
            <Button 
              size="sm" 
              variant="secondary" 
              onClick={handleVerify}
              disabled={verifyUser.isPending}
            >
              Verify
            </Button>
          </div>
        )}

        {/* Edit Form */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Display Name</Label>
            <Input 
              value={formData.username}
              onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
              className="bg-zinc-900 border-zinc-800 focus:border-primary focus:ring-primary/20"
            />
          </div>

          <div className="space-y-2">
            <Label>Bio</Label>
            <Textarea 
              value={formData.bio}
              onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
              className="bg-zinc-900 border-zinc-800 focus:border-primary focus:ring-primary/20 min-h-[100px]"
              placeholder="Tell us about yourself..."
            />
          </div>
        </div>

        {/* Settings Section */}
        <div className="space-y-4 pt-4 border-t border-zinc-800">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
            <Settings className="w-4 h-4" /> Settings
          </h3>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/50">
            <div>
              <p className="font-medium">Invisible Mode</p>
              <p className="text-xs text-muted-foreground">Hide your profile from discovery</p>
            </div>
            <Switch 
              checked={formData.invisible}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, invisible: checked }))}
            />
          </div>
        </div>

        <Button 
          className="w-full bg-primary hover:bg-primary/90 rounded-xl py-6 text-lg font-bold shadow-lg shadow-primary/25"
          onClick={handleSave}
          disabled={updateProfile.isPending}
        >
          {updateProfile.isPending ? "Saving..." : "Save Changes"}
        </Button>
        
        <Button variant="ghost" className="w-full text-red-500 hover:text-red-400 hover:bg-red-500/10">
          <LogOut className="w-4 h-4 mr-2" /> Log Out
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}
