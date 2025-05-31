import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: 'Drug Interaction Detection',
    description: 'This project focuses on the prediction of Drug-Drug Interactions and recommends safer alternative drug combinations. It addresses the need for automated DDI detection due to the complexity and sheer volume of biomedical data and proposes a solution integrating transformer-based and traditional ML models with ensemble learning.',
    tags: ['BioBERT', 'NLP', 'Biomedical'],
    link: 'https://github.com/abhayjit07/Drug-Drug-Interaction-and-Alternate-Recommendation-System'
  },
  {
    title: 'Folder-Management-Autonomous-Builders-Hack',
    description: 'CNN-based deep learning model to detect pneumonia from chest X-rays with high accuracy.',
    tags: ['CNN', 'PyTorch', 'Medical Imaging'],
    link: 'https://github.com/abhayjit07/Folder-Management-Autonomous-Builders-Hack'
  },
  {
    title: 'Patient Dashboard',
    description: 'A React-based dashboard with alerts, appointments, and medication management features.',
    tags: ['React', 'Firestore', 'Flask'],
    link: 'https://github.com/yourusername/patient-dashboard'
  },
  {
    title: 'Alternative Drug Recommender',
    description: 'Used ChemBERTa embeddings to suggest semantically similar but non-interacting drug alternatives.',
    tags: ['FAISS', 'ChemBERTa', 'DrugBank'],
    link: 'https://github.com/yourusername/drug-recommender'
  },
];

export default function ProjectsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const projectsPerView = 2;
  const maxIndex = Math.max(0, projects.length - projectsPerView);

  const goToPrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  return (
    <div className="projects-page">
      <div className="projects-header">
        <h1>Projects</h1>
        <p>A showcase of research and development projects I've worked on.</p>
      </div>

      <div className="projects-carousel-container">
        <button 
          className={`carousel-arrow carousel-arrow-left ${currentIndex === 0 ? 'disabled' : ''}`}
          onClick={goToPrevious}
          disabled={currentIndex === 0}
          aria-label="Previous projects"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="projects-carousel">
          <div 
            className="projects-carousel-track"
            style={{ transform: `translateX(-${currentIndex * (100 / projectsPerView)}%)` }}
          >
            {projects.map((project, idx) => (
              <div className="project-card" key={idx}>
                <h2>{project.title}</h2>
                <p className="description">{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag, i) => (
                    <span className="tag" key={i}>{tag}</span>
                  ))}
                </div>
                <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              </div>
            ))}
          </div>
        </div>

        <button 
          className={`carousel-arrow carousel-arrow-right ${currentIndex >= maxIndex ? 'disabled' : ''}`}
          onClick={goToNext}
          disabled={currentIndex >= maxIndex}
          aria-label="Next projects"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="carousel-indicators">
        {Array.from({ length: maxIndex + 1 }, (_, i) => (
          <button
            key={i}
            className={`indicator ${i === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <style jsx>{`
        .projects-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
          position: relative;
          overflow-x: hidden;
          padding: 0;
        }

        .projects-page::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(30, 41, 59, 0.3) 0%, transparent 50%);
          pointer-events: none;
        }

        .projects-header {
          text-align: center;
          padding: 4rem 2rem 3rem;
          position: relative;
          z-index: 1;
        }

        .projects-header h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          background: linear-gradient(135deg, #e2e8f0, #cbd5e1, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
        }

        .projects-header p {
          font-size: 1.25rem;
          color: rgba(203, 213, 225, 0.8);
          font-weight: 300;
          max-width: 600px;
          margin: 0 auto;
        }

        .projects-carousel-container {
          position: relative;
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
          display: flex;
          align-items: center;
          gap: 2rem;
          z-index: 1;
        }

        .projects-carousel {
          flex: 1;
          overflow: hidden;
          border-radius: 24px;
        }

        .projects-carousel-track {
          display: flex;
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          gap: 2rem;
        }

        .project-card {
          flex: 0 0 calc(50% - 1rem);
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(71, 85, 105, 0.3);
          border-radius: 24px;
          padding: 2.5rem;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.3),
            0 10px 20px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(71, 85, 105, 0.2);
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4);
          border-radius: 24px 24px 0 0;
        }

        .project-card::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }

        .project-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 
            0 30px 60px rgba(0, 0, 0, 0.4),
            0 20px 40px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(71, 85, 105, 0.3),
            0 0 0 1px rgba(59, 130, 246, 0.3);
          border-color: rgba(59, 130, 246, 0.4);
        }

        .project-card:hover::after {
          opacity: 1;
        }

        .project-card h2 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.2;
          background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
          z-index: 1;
        }

        .project-card .description {
          font-size: 1rem;
          color: rgba(203, 213, 225, 0.9);
          margin-bottom: 1.5rem;
          line-height: 1.6;
          position: relative;
          z-index: 1;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
        }

        .tag {
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(51, 65, 85, 0.6));
          color: #cbd5e1;
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.6rem 1.2rem;
          border-radius: 20px;
          border: 1px solid rgba(71, 85, 105, 0.4);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .tag:hover {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3));
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(59, 130, 246, 0.2);
          border-color: rgba(59, 130, 246, 0.5);
          color: #f1f5f9;
        }

        .project-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #1e293b, #334155);
          color: #e2e8f0;
          font-weight: 600;
          text-decoration: none;
          padding: 0.875rem 1.75rem;
          border-radius: 50px;
          border: 1px solid rgba(71, 85, 105, 0.5);
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
          overflow: hidden;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }

        .project-link:hover {
          transform: translateY(-2px);
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          box-shadow: 
            0 12px 30px rgba(59, 130, 246, 0.3),
            0 6px 15px rgba(139, 92, 246, 0.2);
          border-color: rgba(59, 130, 246, 0.6);
          color: white;
        }

        .carousel-arrow {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(71, 85, 105, 0.4);
          border-radius: 50%;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #e2e8f0;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
          z-index: 2;
        }

        .carousel-arrow:hover:not(.disabled) {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          transform: scale(1.1);
          box-shadow: 0 12px 30px rgba(59, 130, 246, 0.3);
          border-color: rgba(59, 130, 246, 0.6);
        }

        .carousel-arrow.disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .carousel-indicators {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 2rem;
          position: relative;
          z-index: 1;
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: none;
          background: rgba(71, 85, 105, 0.5);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator.active {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }

        .indicator:hover:not(.active) {
          background: rgba(71, 85, 105, 0.8);
          transform: scale(1.1);
        }

        /* Mobile optimizations */
        @media (max-width: 768px) {
          .projects-header {
            padding: 3rem 1rem 2rem;
          }

          .projects-carousel-container {
            padding: 1rem;
            gap: 1rem;
          }

          .project-card {
            flex: 0 0 100%;
            padding: 2rem;
            margin: 0;
          }

          .projects-carousel-track {
            gap: 1rem;
          }

          .carousel-arrow {
            width: 50px;
            height: 50px;
          }

          .project-card h2 {
            font-size: 1.25rem;
          }

          .tags {
            gap: 0.5rem;
          }

          .tag {
            font-size: 0.75rem;
            padding: 0.5rem 1rem;
          }

          .project-link {
            padding: 0.75rem 1.5rem;
            font-size: 0.9rem;
          }
        }

        @media (max-width: 480px) {
          .project-card {
            padding: 1.5rem;
          }

          .project-card h2 {
            font-size: 1.125rem;
          }

          .project-card .description {
            font-size: 0.9rem;
          }

          .carousel-arrow {
            width: 45px;
            height: 45px;
          }
        }
      `}</style>
    </div>
  );
}