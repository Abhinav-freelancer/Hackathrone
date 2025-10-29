import { Button } from '@/components/ui/button';
import { ArrowRight, Github } from 'lucide-react';
import { useParallax } from '@/hooks/useParallax';
import heroGradient from '@/assets/hero-gradient.png';
import deviceMockup from '@/assets/device-mockup.png';
import ecgWaveform from '@/assets/ecg-waveform.png';

export function Hero() {
  const backgroundParallax = useParallax({ speed: 0.05 });
  const deviceParallax = useParallax({ speed: 0.12 });
  const waveformParallax = useParallax({ speed: 0.22 });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      ref={backgroundParallax.elementRef}
    >
      {/* Background Layer (slowest) */}
      <div
        className="parallax-layer"
        style={{
          transform: `translate3d(0, ${backgroundParallax.offset}px, 0)`,
        }}
      >
        <img
          src={heroGradient}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[hsl(var(--bg))]/50 to-[hsl(var(--bg))]" />
      </div>

      {/* Device Mockup Layer (medium) */}
      <div
        className="parallax-layer flex items-center justify-center"
        style={{
          transform: `translate3d(0, ${deviceParallax.offset}px, 0) scale(${
            1 - deviceParallax.offset * 0.0001
          })`,
        }}
      >
        <img
          src={deviceMockup}
          alt="BioLock app interface"
          className="w-full max-w-sm md:max-w-md lg:max-w-lg opacity-30 animate-float"
          loading="eager"
        />
      </div>

      {/* ECG Waveform Layer (fastest) */}
      <div
        className="parallax-layer flex items-center justify-center pointer-events-none"
        style={{
          transform: `translate3d(${waveformParallax.offset * 0.3}px, ${
            waveformParallax.offset
          }px, 0)`,
        }}
      >
        <img
          src={ecgWaveform}
          alt=""
          className="w-full max-w-4xl opacity-50"
          loading="eager"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-gradient">BioLock</span>
            <br />
            <span className="text-foreground">
              ECG-Based Biometric Verification
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Identity verification from the inside — secure, spoof-resistant ECG
            authentication for health, wearables, and secure access.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow-accent text-base px-8"
              asChild
            >
              <a href="#demo">
                Try Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 text-base px-8"
              asChild
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 w-5 h-5" />
                View on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Gradient fade at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[hsl(var(--bg))] to-transparent pointer-events-none" />
    </section>
  );
}
