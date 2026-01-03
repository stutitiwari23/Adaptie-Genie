import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, BookOpen, Volume2, Image as ImageIcon, Clock, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAccessibility } from "@/components/AccessibilityContext";

interface LessonModule {
  id: string;
  title: string;
  difficulty: string;
  duration: number;
  type: "text" | "visual" | "audio" | "mixed";
  completed: boolean;
}

const LearningDashboard = () => {
  const { toast } = useToast();
  const [currentLesson, setCurrentLesson] = useState<string | null>(null);
  const [lessons] = useState<LessonModule[]>([
    {
      id: "1",
      title: "Introduction to Mathematics",
      difficulty: "beginner",
      duration: 15,
      type: "mixed",
      completed: false,
    },
    {
      id: "2",
      title: "Basic Addition",
      difficulty: "beginner",
      duration: 20,
      type: "visual",
      completed: false,
    },
    {
      id: "3",
      title: "Understanding Shapes",
      difficulty: "beginner",
      duration: 25,
      type: "visual",
      completed: false,
    },
    {
      id: "4",
      title: "Counting Objects",
      difficulty: "beginner",
      duration: 15,
      type: "mixed",
      completed: false,
    },
  ]);
  const { config, speak } = useAccessibility();

  const generateAdaptiveContent = (lessonId: string) => {
    setCurrentLesson(lessonId);
    const lesson = lessons.find((l) => l.id === lessonId);
    toast({
      title: "Generating adaptive content",
      description: "AI is personalizing this lesson for you...",
    });

    // Optionally read main content when TTS is enabled
    if (lesson && config.textToSpeech) {
      speak(`${lesson.title}. Difficulty ${lesson.difficulty}. Duration ${lesson.duration} minutes.`);
    }

    // Simulate AI content generation
    setTimeout(() => {
      toast({
        title: "Content ready!",
        description: "Your personalized lesson is now available.",
      });
    }, 2000);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-success/10 text-success hover:bg-success/20";
      case "intermediate":
        return "bg-warning/10 text-warning hover:bg-warning/20";
      case "advanced":
        return "bg-destructive/10 text-destructive hover:bg-destructive/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "text":
        return <BookOpen className="h-4 w-4" />;
      case "visual":
        return <ImageIcon className="h-4 w-4" />;
      case "audio":
        return <Volume2 className="h-4 w-4" />;
      case "mixed":
        return <Sparkles className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Active Lessons
                </p>
                <h3 className="text-2xl font-bold text-foreground">4</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <BookOpen className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Completed
                </p>
                <h3 className="text-2xl font-bold text-foreground">0</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Time
                </p>
                <h3 className="text-2xl font-bold text-foreground">75m</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Available Lessons */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Available Lessons
          </CardTitle>
          <CardDescription>
            AI-powered adaptive content tailored to your needs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {lessons.map((lesson) => (
              <div
                key={lesson.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-lg border border-border bg-card p-4 hover:bg-secondary/30 transition-colors"
              >
                <div className="flex items-start gap-3 flex-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    {getTypeIcon(lesson.type)}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-foreground">
                      {lesson.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant="secondary"
                        className={getDifficultyColor(lesson.difficulty)}
                      >
                        {lesson.difficulty}
                      </Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {lesson.duration}m
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  onClick={() => generateAdaptiveContent(lesson.id)}
                  className="w-full sm:w-auto"
                  disabled={currentLesson === lesson.id}
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Start Learning
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Adaptive Features Info */}
      <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Sparkles className="h-5 w-5" />
            AI-Powered Personalization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Content complexity adjusts based on your cognitive level
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Lesson duration adapts to your attention span
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Visual aids generated for visual learners
            </li>
            <li className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
              Audio narration available for all content
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default LearningDashboard;
