
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowDown, ArrowUp, Gauge, Loader2 } from "lucide-react";
import { useWiFiStore } from "@/utils/wifiUtils";
import { useToast } from "@/hooks/use-toast";

export const SpeedTestCard = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [progress, setProgress] = useState(0);
  const { runSpeedTest, speedTestResults } = useWiFiStore();
  const { toast } = useToast();

  const handleSpeedTest = async () => {
    setIsTesting(true);
    setProgress(0);
    
    const testInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(testInterval);
          return prev;
        }
        return prev + 5;
      });
    }, 300);
    
    await runSpeedTest();
    clearInterval(testInterval);
    setProgress(100);
    setIsTesting(false);
    
    toast({
      title: "Speed Test Complete",
      description: "Your network speed test has finished",
      variant: "default",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gauge className="h-5 w-5" />
          Speed Test
        </CardTitle>
        <CardDescription>Test your current network performance</CardDescription>
      </CardHeader>
      <CardContent>
        {isTesting ? (
          <div className="space-y-4">
            <div className="text-center text-muted-foreground mb-2">Testing your connection speed...</div>
            <Progress value={progress} />
          </div>
        ) : speedTestResults ? (
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center p-4 bg-muted/40 rounded-lg">
              <ArrowDown className="h-6 w-6 mx-auto mb-1 text-blue-500" />
              <p className="text-muted-foreground text-sm">Download</p>
              <p className="text-2xl font-bold">{speedTestResults.download} Mbps</p>
            </div>
            <div className="text-center p-4 bg-muted/40 rounded-lg">
              <ArrowUp className="h-6 w-6 mx-auto mb-1 text-green-500" />
              <p className="text-muted-foreground text-sm">Upload</p>
              <p className="text-2xl font-bold">{speedTestResults.upload} Mbps</p>
            </div>
            <div className="col-span-2 text-center p-4 bg-muted/40 rounded-lg">
              <p className="text-muted-foreground text-sm">Ping</p>
              <p className="text-xl font-bold">{speedTestResults.ping} ms</p>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center text-muted-foreground">
            Click the button below to test your connection speed
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          onClick={handleSpeedTest} 
          disabled={isTesting}
        >
          {isTesting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Running Test
            </>
          ) : 'Start Speed Test'}
        </Button>
      </CardFooter>
    </Card>
  );
};
