import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { TrendingUp, Clock, Target, Brain } from "lucide-react";

const ProgressAnalytics = () => {
  const engagementData = [
    { day: "Mon", timeOnTask: 45, completionRate: 85 },
    { day: "Tue", timeOnTask: 38, completionRate: 78 },
    { day: "Wed", timeOnTask: 52, completionRate: 92 },
    { day: "Thu", timeOnTask: 48, completionRate: 88 },
    { day: "Fri", timeOnTask: 55, completionRate: 95 },
  ];

  const adaptabilityData = [
    { lesson: "Lesson 1", difficulty: 3, adjusted: true },
    { lesson: "Lesson 2", difficulty: 4, adjusted: true },
    { lesson: "Lesson 3", difficulty: 5, adjusted: true },
    { lesson: "Lesson 4", difficulty: 4, adjusted: true },
  ];

  const learningOutcomes = [
    { metric: "Pre-test Score", value: 65 },
    { metric: "Current Score", value: 82 },
    { metric: "Improvement", value: 17 },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                <p className="text-sm font-medium">Improvement</p>
              </div>
              <p className="text-3xl font-bold text-foreground">+26%</p>
              <p className="text-xs text-success">↑ from last week</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <p className="text-sm font-medium">Avg. Time</p>
              </div>
              <p className="text-3xl font-bold text-foreground">48m</p>
              <p className="text-xs text-muted-foreground">per session</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Target className="h-4 w-4" />
                <p className="text-sm font-medium">Completion</p>
              </div>
              <p className="text-3xl font-bold text-foreground">88%</p>
              <p className="text-xs text-success">↑ 5% this week</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Brain className="h-4 w-4" />
                <p className="text-sm font-medium">Adaptations</p>
              </div>
              <p className="text-3xl font-bold text-foreground">75%</p>
              <p className="text-xs text-muted-foreground">of lessons</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Engagement Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Engagement Metrics</CardTitle>
          <CardDescription>
            Time on task and completion rates over the past week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              timeOnTask: {
                label: "Time on Task (min)",
                color: "hsl(var(--primary))",
              },
              completionRate: {
                label: "Completion Rate (%)",
                color: "hsl(var(--success))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="day" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="timeOnTask"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))" }}
                />
                <Line
                  type="monotone"
                  dataKey="completionRate"
                  stroke="hsl(var(--success))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--success))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Learning Outcomes */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Learning Outcomes</CardTitle>
            <CardDescription>Performance improvement over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Score",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[200px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={learningOutcomes}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="metric" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar 
                    dataKey="value" 
                    fill="hsl(var(--primary))"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content Adaptability</CardTitle>
            <CardDescription>AI-driven difficulty adjustments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {adaptabilityData.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {item.lesson}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Difficulty Level: {item.difficulty}/10
                    </p>
                  </div>
                  {item.adjusted && (
                    <div className="rounded-full bg-success/10 px-3 py-1">
                      <span className="text-xs font-medium text-success">
                        Adapted
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Accessibility Impact */}
      <Card className="bg-gradient-to-br from-primary/5 to-success/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Brain className="h-5 w-5" />
            Accessibility Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                Text-to-Speech Usage
              </p>
              <p className="text-2xl font-bold text-foreground">92%</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                High Contrast Mode
              </p>
              <p className="text-2xl font-bold text-foreground">Active</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                Font Size Adjustment
              </p>
              <p className="text-2xl font-bold text-foreground">120%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgressAnalytics;
