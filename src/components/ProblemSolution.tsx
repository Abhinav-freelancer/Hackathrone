import { Shield, Lock, Activity, Zap } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function ProblemSolution() {
  const { elementRef, isVisible } = useScrollReveal();

  return (
    <section
      ref={elementRef}
      className="py-20 md:py-32 relative"
    >
      <div className="container mx-auto px-4">
        <div
          className={`grid md:grid-cols-2 gap-12 md:gap-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Problem */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full glass-card text-sm text-primary font-medium">
              The Problem
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold">
              Traditional Authentication is{' '}
              <span className="text-gradient">Vulnerable</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Passwords can be stolen. Fingerprints can be spoofed. Face
              recognition can be fooled with photos. Modern security demands
              something deeper — something that can't be replicated or faked.
            </p>

            <ul className="space-y-4">
              {[
                'Passwords are easily compromised',
                'Biometric spoofing is increasingly common',
                'Multi-factor auth adds friction',
                'IoT devices lack robust authentication',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-destructive" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full glass-card text-sm text-success font-medium">
              The Solution
            </div>

            <h2 className="text-3xl md:text-4xl font-bold">
              Your Heart is Your{' '}
              <span className="text-gradient">Password</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed">
              BioLock uses your unique ECG signature — the electrical pattern of
              your heartbeat — to verify your identity. It's impossible to
              replicate, continuously present, and requires zero user effort.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Shield,
                  title: 'Spoof-Resistant',
                  desc: 'Cannot be replicated or stolen',
                },
                {
                  icon: Lock,
                  title: 'Always Unique',
                  desc: 'Each heartbeat is individual',
                },
                {
                  icon: Activity,
                  title: 'Continuous Auth',
                  desc: 'Real-time verification',
                },
                {
                  icon: Zap,
                  title: 'Zero Friction',
                  desc: 'No passwords to remember',
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="glass-card p-4 rounded-xl hover:scale-105 transition-transform duration-300"
                >
                  <feature.icon className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
