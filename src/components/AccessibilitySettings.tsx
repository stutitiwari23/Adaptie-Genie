import { useMemo } from "react";
import { useAccessibility } from "@/components/AccessibilityContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { useToast } from "@/hooks/use-toast";

const AccessibilitySettings = () => {
  const { config, setConfig, stopSpeech, readAllVisibleText } = useAccessibility();
  const { toast } = useToast();

  const voiceSpeedLabel = useMemo(() => `${config.voiceSpeed}%`, [config.voiceSpeed]);
  const fontSizeLabel = useMemo(() => `${config.fontSize}%`, [config.fontSize]);

  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  const handleSave = () => {
    // Persist using the same key the provider reads
    localStorage.setItem("accessibilityConfig", JSON.stringify(config));
    toast({ title: "Settings saved", description: "Your accessibility preferences were saved locally." });
  };

  const handleReset = () => {
    setConfig({
      textToSpeech: true,
      highContrast: false,
      fontSize: 100,
      voiceSpeed: 100,
      colorBlindMode: "none",
      animations: true,
      theme: "light",
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Accessibility Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* High Contrast */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>High Contrast</Label>
              <p className="text-sm text-muted-foreground">Increase contrast for better visibility.</p>
            </div>
            <Switch
              checked={config.highContrast}
              onCheckedChange={(checked) => setConfig((prev) => ({ ...prev, highContrast: checked }))}
            />
          </div>

          {/* Font Size (percentage 75–200) */}
          <div className="space-y-2">
            <Label>Font Size</Label>
            <Slider
              value={[config.fontSize]}
              min={75}
              max={200}
              step={5}
              onValueChange={([value]) => setConfig((prev) => ({ ...prev, fontSize: Number(value) }))}
            />
            <p className="text-sm text-muted-foreground">Size: {fontSizeLabel}</p>
          </div>

          {/* Color Blind Mode */}
          <div className="space-y-2">
            <Label>Color Blind Mode</Label>
            <Select
              value={config.colorBlindMode}
              onValueChange={(value) => setConfig((prev) => ({ ...prev, colorBlindMode: value as typeof config.colorBlindMode }))}
            >
              <SelectTrigger className="w-[240px]">
                <SelectValue placeholder="Select mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="protanopia">Protanopia</SelectItem>
                <SelectItem value="deuteranopia">Deuteranopia</SelectItem>
                <SelectItem value="tritanopia">Tritanopia</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Animations */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Enable Animations</Label>
              <p className="text-sm text-muted-foreground">Disable animations for reduced motion.</p>
            </div>
            <Switch
              checked={config.animations}
              onCheckedChange={(checked) => setConfig((prev) => ({ ...prev, animations: checked }))}
            />
          </div>

          {/* Text to Speech Toggle Button */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Text to Speech</Label>
              <p className="text-sm text-muted-foreground">
                Enable audio narration for visible page content.
              </p>
              {!ttsSupported && (
                <p className="text-xs text-destructive">Text-to-Speech is not supported in this browser.</p>
              )}
            </div>
            <Switch
              aria-label="Text to Speech"
              aria-checked={config.textToSpeech}
              checked={config.textToSpeech}
              onCheckedChange={(checked) => {
                // Update state and persist
                setConfig((prev) => ({ ...prev, textToSpeech: checked }));
                localStorage.setItem("accessibilityConfig", JSON.stringify({ ...config, textToSpeech: checked }));

                // Handle support and behavior
                if (!ttsSupported) {
                  // Gracefully revert to OFF if unsupported
                  setTimeout(() => setConfig((prev) => ({ ...prev, textToSpeech: false })), 0);
                  return;
                }

                if (checked) {
                  readAllVisibleText();
                } else {
                  stopSpeech();
                }
              }}
            />
          </div>

          {/* Voice Speed (percentage 50–200) */}
          <div className="space-y-2">
            <Label>Voice Speed</Label>
            <Slider
              value={[config.voiceSpeed]}
              min={50}
              max={200}
              step={5}
              onValueChange={([value]) => setConfig((prev) => ({ ...prev, voiceSpeed: Number(value) }))}
            />
            <p className="text-sm text-muted-foreground">Speed: {voiceSpeedLabel}</p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button variant="default" onClick={handleSave}>Save</Button>
            <Button variant="outline" onClick={handleReset}>Reset to Defaults</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccessibilitySettings;
