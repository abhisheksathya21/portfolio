import { Suspense, lazy } from 'react';
import Header from './Components/Header';
import HeroSection from './Components/HeroSection';
import CustomCursor from './Components/CustomCursor';
import Footer from './Components/Footer';

// Lazy load heavy sections
const About = lazy(() => import('./Components/About'));
const SkillSection = lazy(() => import('./Components/SkillSection'));
const ProjectSection = lazy(() => import('./Components/ProjectSection'));
const Education = lazy(() => import('./Components/Education'));
const Contact = lazy(() => import('./Components/Contact'));

const LoadingFallback = () => (
  <div className="h-screen w-full flex items-center justify-center bg-[#0a0118] text-white">
    <div className="animate-pulse space-y-4 text-center">
      <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p className="text-gray-400">Loading System...</p>
    </div>
  </div>
);

const App = () => {
  return (
    <main className="bg-[#0a0118] text-white min-h-screen relative selection:bg-violet-500/30">
      <CustomCursor />
      <Header />
      <HeroSection />

      <Suspense fallback={<LoadingFallback />}>
        <About />
        <SkillSection />
        <ProjectSection />
        <Education />
        <Contact />
      </Suspense>

      <Footer />
    </main>
  )
}

export default App
