import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Activity, CheckCircle2, XCircle } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import ecgWaveform from '@/assets/ecg-waveform.png';

export function Demo() {
  const { elementRef, isVisible } = useScrollReveal();
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<'success' | 'failure' | null>(null);

  const handleVerify = () => {
    setIsVerifying(true);
    setResult(null);

    // Simulate verification process
    setTimeout(() => {
      setIsVerifying(false);
      setResult('success');
    }, 2000);
  };

  const similarityScore = 96.8;

  return (
    <section
      id="demo"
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
            See It In <span className="text-gradient">Action</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Experience the verification process with our interactive demo
          </p>
        </div>

        <div
          className={`max-w-4xl mx-auto transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            {/* Waveform Visualization */}
            <div className="relative mb-8 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 p-8">
              <img
                src={ecgWaveform}
                alt="ECG waveform visualization"
                className="w-full h-auto opacity-80"
              />
              
              {isVerifying && (
                <div className="absolute inset-0 bg-primary/10 flex items-center justify-center backdrop-blur-sm">
                  <Activity className="w-12 h-12 text-primary animate-pulse" />
                </div>
              )}
            </div>

            {/* Similarity Score */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="glass-card p-6 rounded-xl">
                <p className="text-sm text-muted-foreground mb-2">
                  Similarity Score
                </p>
                <p className="text-4xl font-bold text-gradient">
                  {similarityScore}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Confidence threshold: 95%
                </p>
              </div>

              <div className="glass-card p-6 rounded-xl">
                <p className="text-sm text-muted-foreground mb-2">
                  Verification Status
                </p>
                {result === 'success' && (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-8 h-8 text-success" />
                    <span className="text-2xl font-bold text-success">
                      Verified
                    </span>
                  </div>
                )}
                {result === 'failure' && (
                  <div className="flex items-center gap-2">
                    <XCircle className="w-8 h-8 text-destructive" />
                    <span className="text-2xl font-bold text-destructive">
                      Failed
                    </span>
                  </div>
                )}
                {!result && !isVerifying && (
                  <span className="text-2xl font-bold text-muted-foreground">
                    Ready
                  </span>
                )}
                {isVerifying && (
                  <span className="text-2xl font-bold text-primary">
                    Verifying...
                  </span>
                )}
              </div>
            </div>

            {/* Action Button */}
            <Button
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6"
              onClick={handleVerify}
              disabled={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Activity className="mr-2 w-5 h-5 animate-pulse" />
                  Verifying ECG Signal...
                </>
              ) : (
                <>
                  <Activity className="mr-2 w-5 h-5" />
                  Start Verification
                </>
              )}
            </Button>

            <p className="text-center text-sm text-muted-foreground mt-4">
              This is a simulated demo. Real implementation requires ECG sensor hardware.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
