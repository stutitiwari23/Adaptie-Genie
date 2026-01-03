import { useState, useEffect } from "react";
import { Brain, BookOpen, BarChart3, Settings } from "lucide-react";
import LearnerProfile from "@/components/LearnerProfile";
import LearningDashboard from "@/components/LearningDashboard";
import ProgressAnalytics from "@/components/ProgressAnalytics";
import AccessibilitySettings from "@/components/AccessibilitySettings";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAccessibility } from "@/components/AccessibilityContext";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState("learning");
  const { config, setConfig } = useAccessibility();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      authListener?.subscription?.unsubscribe?.();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="app-header border-b border-border bg-card shadow-sm">
        <div className="app-container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80">
                <Brain className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Adaptive Learning AI</h1>
                <p className="text-sm text-muted-foreground">Personalized education for every learner</p>
              </div>
            </div>

            {/* Top-right controls */}
            <div className="flex items-center gap-3">
              {/* Theme toggle */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Dark</span>
                <Switch
                  id="theme-toggle"
                  checked={config.theme === "dark"}
                  onCheckedChange={(checked) => setConfig((prev) => ({ ...prev, theme: checked ? "dark" : "light" }))}
                />
              </div>

              {/* Login */}
              {!user && (
                <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
                  <DialogTrigger asChild>
                    <Button variant="secondary" size="sm">Login</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Login</DialogTitle>
                      <DialogDescription>Enter your credentials</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-3">
                      <input className="border rounded p-2" placeholder="Email" id="login-email" type="email" />
                      <input className="border rounded p-2" placeholder="Password" id="login-pass" type="password" />
                    </div>
                    <DialogFooter>
                      <Button
                        onClick={async () => {
                          const email = (document.getElementById("login-email") as HTMLInputElement)?.value;
                          const pass = (document.getElementById("login-pass") as HTMLInputElement)?.value;
                          if (!email || !pass) {
                            toast({ title: "Missing fields", description: "Please provide email and password.", variant: "destructive" });
                            return;
                          }
                          try {
                            const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
                            if (error) throw error;
                            toast({ title: "Logged in", description: `Welcome back, ${data.user?.email}` });
                            localStorage.setItem("authUser", JSON.stringify({ id: data.user?.id, email: data.user?.email }));
                            setLoginOpen(false);
                          } catch (err: any) {
                            toast({ title: "Login failed", description: err?.message || "Unable to login", variant: "destructive" });
                          }
                        }}
                      >
                        Login
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}

              {/* Register */}
              {!user && (
                <Dialog open={registerOpen} onOpenChange={setRegisterOpen}>
                  <DialogTrigger asChild>
                    <Button variant="secondary" size="sm">Register</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Register</DialogTitle>
                      <DialogDescription>Create your account</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-3">
                      <input className="border rounded p-2" placeholder="Name" id="reg-name" />
                      <input className="border rounded p-2" placeholder="Email" id="reg-email" type="email" />
                      <input className="border rounded p-2" placeholder="Password" id="reg-pass" type="password" />
                    </div>
                    <DialogFooter>
                      <Button
                        onClick={async () => {
                          const name = (document.getElementById("reg-name") as HTMLInputElement)?.value;
                          const email = (document.getElementById("reg-email") as HTMLInputElement)?.value;
                          const pass = (document.getElementById("reg-pass") as HTMLInputElement)?.value;
                          if (!name || !email || !pass) {
                            toast({ title: "Missing fields", description: "Please provide name, email and password.", variant: "destructive" });
                            return;
                          }
                          try {
                            const { data, error } = await supabase.auth.signUp({
                              email,
                              password: pass,
                              options: { data: { full_name: name } },
                            });
                            if (error) throw error;
                            toast({ title: "Registered", description: `Welcome, ${data.user?.email}. Check your email if confirmation is required.` });
                            localStorage.setItem("authUser", JSON.stringify({ id: data.user?.id, email: data.user?.email, name }));
                            setRegisterOpen(false);
                          } catch (err: any) {
                            toast({ title: "Registration failed", description: err?.message || "Unable to register", variant: "destructive" });
                          }
                        }}
                      >
                        Register
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}



              {/* Logout */}
              {user ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={async () => {
                    try {
                      await supabase.auth.signOut();
                      localStorage.removeItem("authUser");
                      toast({ title: "Logged out", description: "You have been signed out." });
                    } catch (err: any) {
                      toast({ title: "Logout failed", description: err?.message || "Unable to logout", variant: "destructive" });
                    }
                  }}
                >
                  Logout
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-container">
        <div className="app-content">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="app-tabslist grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <Brain className="h-4 w-4" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
              <TabsTrigger value="learning" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                <span className="hidden sm:inline">Learn</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Progress</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Settings</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="app-section-gap">
              <LearnerProfile />
            </TabsContent>

            <TabsContent value="learning" className="app-section-gap">
              <LearningDashboard />
            </TabsContent>

            <TabsContent value="analytics" className="app-section-gap">
              <ProgressAnalytics />
            </TabsContent>

            <TabsContent value="settings" className="app-section-gap">
              <AccessibilitySettings />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Index;
