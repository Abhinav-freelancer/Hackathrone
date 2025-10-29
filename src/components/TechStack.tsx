import { useScrollReveal } from '@/hooks/useScrollReveal';
import architectureDiagram from '@/assets/architecture-diagram.png';

export function TechStack() {
  const { elementRef, isVisible } = useScrollReveal();

  const technologies = [
    { name: 'Python', category: 'Language' },
    { name: 'TensorFlow', category: 'ML Framework' },
    { name: 'OpenCV', category: 'Signal Processing' },
    { name: 'NumPy', category: 'Computation' },
    { name: 'Pandas', category: 'Data Analysis' },
    { name: 'Flask', category: 'API Server' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Docker', category: 'Deployment' },
  ];

  return (
    <section
      id="tech-stack"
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
            Built with <span className="text-gradient">Modern Tech</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Powered by industry-leading tools and frameworks
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Architecture Diagram */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">System Architecture</h3>
              <img
                src={architectureDiagram}
                alt="BioLock system architecture diagram showing preprocessing, feature extraction, template storage, and verification components"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>

          {/* Tech Badges */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              {technologies.map((tech, i) => (
                <div
                  key={i}
                  className="glass-card p-4 rounded-xl hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-sm text-muted-foreground mb-1">
                    {tech.category}
                  </div>
                  <div className="font-bold text-foreground">{tech.name}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 glass-card p-6 rounded-xl">
              <h4 className="font-semibold text-foreground mb-2">
                Key Features
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Real-time signal processing pipeline</li>
                <li>• Machine learning-based feature extraction</li>
                <li>• Secure template encryption and storage</li>
                <li>• RESTful API for easy integration</li>
                <li>• Scalable microservices architecture</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
