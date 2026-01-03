import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { Save, User } from "lucide-react";

interface ProfileData {
  name: string;
  age: string;
  disabilities: string[];
  cognitiveLevel: number;
  attentionSpan: number;
  learningPreferences: string[];
}

const LearnerProfile = () => {
  const { toast } = useToast();
  const [profile, setProfile] = useState<ProfileData>({
    name: "",
    age: "",
    disabilities: [],
    cognitiveLevel: 5,
    attentionSpan: 5,
    learningPreferences: [],
  });

  const disabilities = [
    { id: "adhd", label: "ADHD" },
    { id: "dyslexia", label: "Dyslexia" },
    { id: "visual", label: "Visual Impairment" },
    { id: "hearing", label: "Hearing Impairment" },
    { id: "autism", label: "Autism Spectrum" },
  ];

  const learningPreferences = [
    { id: "visual", label: "Visual Learning" },
    { id: "auditory", label: "Auditory Learning" },
    { id: "kinesthetic", label: "Hands-on Activities" },
    { id: "reading", label: "Reading/Writing" },
  ];

  const handleSave = () => {
    // In a real app, this would save to a database
    localStorage.setItem("learnerProfile", JSON.stringify(profile));
    toast({
      title: "Profile saved successfully",
      description: "Your learning profile has been updated.",
    });
  };

  const toggleDisability = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      disabilities: prev.disabilities.includes(id)
        ? prev.disabilities.filter((d) => d !== id)
        : [...prev.disabilities, id],
    }));
  };

  const togglePreference = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      learningPreferences: prev.learningPreferences.includes(id)
        ? prev.learningPreferences.filter((p) => p !== id)
        : [...prev.learningPreferences, id],
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Learner Profile</CardTitle>
              <CardDescription>
                Help us personalize your learning experience
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Information */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={profile.name}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                placeholder="Enter your age"
                value={profile.age}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, age: e.target.value }))
                }
              />
            </div>
          </div>

          {/* Disabilities */}
          <div className="space-y-3">
            <Label>Learning Considerations</Label>
            <div className="grid gap-3 md:grid-cols-2">
              {disabilities.map((disability) => (
                <div
                  key={disability.id}
                  className="flex items-center space-x-2 rounded-lg border border-border bg-card p-3 hover:bg-secondary/50 transition-colors"
                >
                  <Checkbox
                    id={disability.id}
                    checked={profile.disabilities.includes(disability.id)}
                    onCheckedChange={() => toggleDisability(disability.id)}
                  />
                  <label
                    htmlFor={disability.id}
                    className="flex-1 cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {disability.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Cognitive Level */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Cognitive Processing Level</Label>
              <span className="text-sm font-medium text-muted-foreground">
                {profile.cognitiveLevel}/10
              </span>
            </div>
            <Slider
              value={[profile.cognitiveLevel]}
              onValueChange={([value]) =>
                setProfile((prev) => ({ ...prev, cognitiveLevel: value }))
              }
              max={10}
              min={1}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Lower values indicate need for simplified content
            </p>
          </div>

          {/* Attention Span */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Attention Span (minutes)</Label>
              <span className="text-sm font-medium text-muted-foreground">
                {profile.attentionSpan * 5} min
              </span>
            </div>
            <Slider
              value={[profile.attentionSpan]}
              onValueChange={([value]) =>
                setProfile((prev) => ({ ...prev, attentionSpan: value }))
              }
              max={12}
              min={1}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Helps determine optimal lesson length
            </p>
          </div>

          {/* Learning Preferences */}
          <div className="space-y-3">
            <Label>Learning Preferences</Label>
            <div className="grid gap-3 md:grid-cols-2">
              {learningPreferences.map((pref) => (
                <div
                  key={pref.id}
                  className="flex items-center space-x-2 rounded-lg border border-border bg-card p-3 hover:bg-secondary/50 transition-colors"
                >
                  <Checkbox
                    id={`pref-${pref.id}`}
                    checked={profile.learningPreferences.includes(pref.id)}
                    onCheckedChange={() => togglePreference(pref.id)}
                  />
                  <label
                    htmlFor={`pref-${pref.id}`}
                    className="flex-1 cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {pref.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <Button onClick={handleSave} className="w-full" size="lg">
            <Save className="mr-2 h-4 w-4" />
            Save Profile
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default LearnerProfile;
