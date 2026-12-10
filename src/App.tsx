import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PanoramicDivider from './components/PanoramicDivider';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import About from './components/About';
import Workflow from './components/Workflow';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoModal, { type ActiveVideoMedia } from './components/VideoModal';
import ProjectBriefModal from './components/ProjectBriefModal';
import type { ProjectItem } from './config/portfolio';

export default function App() {
  const [activeMedia, setActiveMedia] = useState<ActiveVideoMedia | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefService, setBriefService] = useState<string | undefined>(undefined);

  const handleSelectProject = (project: ProjectItem) => {
    setActiveMedia({
      title: project.title,
      category: `${project.category} · ${project.formatLabel}`,
      description: project.description,
      videoUrl: project.videoUrl,
      aspectRatio: project.aspectRatio,
      isPlaceholder: project.isPlaceholder,
    });
  };

  const openProjectBrief = (serviceTitle?: string) => {
    setBriefService(serviceTitle);
    setBriefOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050916] text-[#F5F7FF] flex flex-col overflow-x-clip">
        <Navbar />

        <main className="flex-1">
          <Hero />
          <PanoramicDivider />
          <Portfolio onSelectProject={handleSelectProject} />
          <Services onSelectService={(service) => openProjectBrief(service)} />
          <About />
          <Workflow />
          <Contact onStartProject={() => openProjectBrief()} />
        </main>

        <Footer />

        <VideoModal
          media={activeMedia}
          onClose={() => setActiveMedia(null)}
          onRequestSimilar={() => openProjectBrief()}
        />

        <ProjectBriefModal
          isOpen={briefOpen}
          initialService={briefService}
          onClose={() => setBriefOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
