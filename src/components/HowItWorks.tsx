import { Filter, Scan, Database, CheckCircle } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function HowItWorks() {
  const { elementRef, isVisible } = useScrollReveal();

  const steps = [
    {
      icon: Filter,
      title: 'Preprocessing',
      description:
        'Raw ECG signals are cleaned and normalized to remove noise and ensure consistency across readings.',
      color: 'from-primary/20 to-primary/5',
    },
    {
      icon: Scan,
      title: 'Feature Extraction',
      description:
        'Advanced algorithms identify unique patterns in your heartbeat — the peaks, intervals, and waveforms that make you, you.',
      color: 'from-accent/20 to-accent/5',
    },
    {
      icon: Database,
      title: 'Template Storage',
      description:
        'Your biometric template is securely encrypted and stored, creating a reference for future authentication attempts.',
      color: 'from-success/20 to-success/5',
    },
    {
      icon: CheckCircle,
      title: 'Verification',
      description:
        'When you authenticate, your live ECG is compared against the stored template using similarity matching algorithms.',
      color: 'from-primary/20 to-primary/5',
    },
  ];

  return (
    <section
      id="how-it-works"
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
            How <span className="text-gradient">BioLock</span> Works
          </h2>
          <p className="text-muted-foreground text-lg">
            From signal to verification in four seamless steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`glass-card p-6 rounded-2xl hover:-translate-y-2 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Step Number */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}
                >
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-3xl font-bold text-muted-foreground/30">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
