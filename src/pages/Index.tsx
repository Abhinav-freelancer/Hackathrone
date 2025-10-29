import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { ProblemSolution } from '@/components/ProblemSolution';
import { HowItWorks } from '@/components/HowItWorks';
import { Demo } from '@/components/Demo';
import { ECGUpload } from '@/components/ECGUpload';
import { TechStack } from '@/components/TechStack';
import { Footer } from '@/components/Footer';
import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    // Set dark theme by default on mount
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <Demo />
        <ECGUpload />
        <TechStack />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
