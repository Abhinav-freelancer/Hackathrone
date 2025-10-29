import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, Activity, User, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useToast } from '@/hooks/use-toast';

interface IdentificationResult {
  userId: string;
  name: string;
  confidence: number;
  matchedAt: Date;
}

const MOCK_DATABASE = [
  { userId: 'USR001', name: 'Alice Johnson', ecgPattern: 'pattern_a' },
  { userId: 'USR002', name: 'Bob Smith', ecgPattern: 'pattern_b' },
  { userId: 'USR003', name: 'Carol Davis', ecgPattern: 'pattern_c' },
  { userId: 'USR004', name: 'David Wilson', ecgPattern: 'pattern_d' },
];

export function ECGUpload() {
  const { elementRef, isVisible } = useScrollReveal();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processECGFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    setResult(null);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate identification - randomly pick a user with high confidence
    const matchedUser = MOCK_DATABASE[Math.floor(Math.random() * MOCK_DATABASE.length)];
    const confidence = 92 + Math.random() * 7; // 92-99%

    const identificationResult: IdentificationResult = {
      userId: matchedUser.userId,
      name: matchedUser.name,
      confidence: Math.round(confidence * 10) / 10,
      matchedAt: new Date(),
    };

    setResult(identificationResult);
    setIsProcessing(false);

    toast({
      title: "Identification Complete",
      description: `Match found: ${identificationResult.name} (${identificationResult.confidence}%)`,
    });
  }, [toast]);

  const handleFileSelect = useCallback((file: File) => {
    if (!file.name.match(/\.(csv|txt|dat)$/i)) {
      toast({
        title: "Invalid File Type",
        description: "Please upload a CSV, TXT, or DAT file containing ECG data.",
        variant: "destructive",
      });
      return;
    }

    processECGFile(file);
  }, [processECGFile, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <section
      id="upload"
      ref={elementRef}
      className="py-20 md:py-32 relative"
    >
      <div className="container mx-auto px-4">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Identify <span className="text-gradient">ECG Owner</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Upload ECG data to identify the person through biometric analysis
          </p>
        </div>

        <div
          className={`max-w-4xl mx-auto transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            {/* Upload Area */}
            <div
              className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                isDragging
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <input
                type="file"
                id="ecg-upload"
                className="hidden"
                accept=".csv,.txt,.dat"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileSelect(file);
                }}
                disabled={isProcessing}
              />

              {!isProcessing && !result && (
                <label
                  htmlFor="ecg-upload"
                  className="cursor-pointer block space-y-4"
                >
                  <Upload className="w-16 h-16 mx-auto text-muted-foreground" />
                  <div>
                    <p className="text-xl font-semibold mb-2">
                      Drop ECG file here or click to upload
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Supports CSV, TXT, or DAT formats
                    </p>
                  </div>
                </label>
              )}

              {isProcessing && (
                <div className="space-y-4">
                  <Activity className="w-16 h-16 mx-auto text-primary animate-pulse" />
                  <p className="text-xl font-semibold">Processing ECG Data...</p>
                  <p className="text-sm text-muted-foreground">
                    Analyzing waveform and matching against database
                  </p>
                </div>
              )}

              {result && !isProcessing && (
                <div className="space-y-6">
                  <CheckCircle2 className="w-16 h-16 mx-auto text-success" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Identity Confirmed
                    </p>
                    <h3 className="text-3xl font-bold mb-1">{result.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      User ID: {result.userId}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 max-w-md mx-auto">
                    <div className="glass-card p-4 rounded-xl">
                      <p className="text-xs text-muted-foreground mb-1">
                        Confidence Score
                      </p>
                      <p className="text-2xl font-bold text-gradient">
                        {result.confidence}%
                      </p>
                    </div>
                    <div className="glass-card p-4 rounded-xl">
                      <p className="text-xs text-muted-foreground mb-1">
                        Match Time
                      </p>
                      <p className="text-sm font-semibold">
                        {result.matchedAt.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setResult(null);
                      const input = document.getElementById('ecg-upload') as HTMLInputElement;
                      if (input) input.value = '';
                    }}
                    variant="outline"
                    className="mt-4"
                  >
                    <Upload className="mr-2 w-4 h-4" />
                    Upload Another File
                  </Button>
                </div>
              )}
            </div>

            {/* Database Info */}
            <div className="mt-8 glass-card p-6 rounded-xl">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-primary mt-1" />
                <div>
                  <p className="font-semibold mb-2">Registered Users Database</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Currently tracking {MOCK_DATABASE.length} registered ECG profiles
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {MOCK_DATABASE.map((user) => (
                      <span
                        key={user.userId}
                        className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {user.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-muted-foreground mt-6">
              This is a simulated demo using mock data. Real implementation requires trained ML models and secure biometric storage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
